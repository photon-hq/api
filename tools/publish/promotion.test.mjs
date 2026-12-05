import assert from "node:assert/strict";
import test from "node:test";
import { checkCandidate, findCandidate } from "./promotion.mjs";

const repository = "example/api";
const candidate = "c".repeat(40);
const main = "a".repeat(40);
const merge = "e".repeat(40);
const run = (status, conclusion, extra = {}) => ({
  head_sha: candidate, event: "push", head_branch: "release-candidate", status, conclusion,
  run_number: 7, run_attempt: 1, html_url: "https://github.com/example/api/actions/runs/1", ...extra,
});
const runsPath = `/repos/${repository}/actions/workflows/ci.yml/runs?head_sha=${candidate}&event=push&branch=release-candidate&per_page=100`;

/** A fake GitHub API: each path answers in turn from its list, repeating the last answer. */
function fakeApi(responses) {
  const calls = [];
  const api = async (path) => {
    calls.push(path);
    const answers = responses[path];
    assert.ok(answers, `unexpected request ${path}`);
    return answers.length > 1 ? answers.shift() : answers[0];
  };
  return { api, calls };
}

const pullRequest = ({ ref = "release-candidate", repo = repository, base = "main" } = {}) => ({
  pull_request: { head: { ref, sha: candidate, repo: { full_name: repo } }, base: { ref: base } },
});

test("the promotion pull request is release-candidate -> main in this repository", async () => {
  const { api, calls } = fakeApi({});
  const find = (event) => findCandidate({ api, repository, eventName: "pull_request", ref: "refs/pull/19/merge", sha: merge, event });
  assert.equal(await find(pullRequest()), candidate);
  assert.equal(await find(pullRequest({ repo: "someone/api" })), null, "a fork's branch of the same name is a contributor pull request");
  assert.equal(await find(pullRequest({ ref: "fix-retry" })), null);
  assert.equal(await find(pullRequest({ base: "release-candidate" })), null);
  assert.deepEqual(calls, []);
});

test("the push of the promotion merge is a merge whose second parent CI tested on release-candidate", async () => {
  const commit = (parents) => [{ tree: { sha: "t".repeat(40) }, parents: parents.map((sha) => ({ sha })) }];
  const push = (responses, extra = {}) => findCandidate({ api: fakeApi(responses).api, repository, eventName: "push", ref: "refs/heads/main", sha: merge, event: {}, ...extra });
  const mergePath = `/repos/${repository}/git/commits/${merge}`;
  assert.equal(await push({ [mergePath]: commit([main, candidate]), [runsPath]: [{ workflow_runs: [run("completed", "failure")] }] }), candidate);
  assert.equal(await push({ [mergePath]: commit([main, candidate]), [runsPath]: [{ workflow_runs: [] }] }), null, "a merge of a contributor branch");
  assert.equal(await push({ [mergePath]: commit([main, candidate]), [runsPath]: [{ workflow_runs: [run("completed", "success", { event: "pull_request" })] }] }), null);
  assert.equal(await push({ [mergePath]: commit([main]) }), null, "a squash or a fast-forward");
  assert.equal(await push({}, { ref: "refs/heads/release-candidate" }), null);
  assert.equal(await push({}, { eventName: "schedule" }), null);
  assert.equal(await push({}, { eventName: "workflow_dispatch" }), null);
});

const trees = (mergeTree, candidateTree = "t".repeat(40)) => ({
  [`/repos/${repository}/git/commits/${merge}`]: [{ tree: { sha: mergeTree } }],
  [`/repos/${repository}/git/commits/${candidate}`]: [{ tree: { sha: candidateTree } }],
});
const check = (responses, options = {}) => {
  const waits = [];
  const promise = checkCandidate({ api: fakeApi(responses).api, repository, sha: merge, candidate, wait: async (ms) => { waits.push(ms); }, log: () => {}, ...options });
  return { promise, waits };
};

test("the check waits for CI on the candidate, then compares the trees", async () => {
  const responses = { [runsPath]: [{ workflow_runs: [] }, { workflow_runs: [run("in_progress", null)] }, { workflow_runs: [run("completed", "success")] }], ...trees("t".repeat(40)) };
  const { promise, waits } = check(responses);
  await promise;
  assert.equal(waits.length, 2);
});

test("a promoted tree that differs from the tested candidate fails", async () => {
  const { promise } = check({ [runsPath]: [{ workflow_runs: [run("completed", "success")] }], ...trees("u".repeat(40)) });
  await assert.rejects(promise, /differs from the tested release candidate/);
});

test("a candidate whose CI failed fails, and its successful re-run passes", async () => {
  await assert.rejects(check({ [runsPath]: [{ workflow_runs: [run("completed", "failure")] }], ...trees("t".repeat(40)) }).promise, /ended failure/);
  const rerun = [run("completed", "failure"), run("completed", "success", { run_attempt: 2 })];
  await check({ [runsPath]: [{ workflow_runs: rerun }], ...trees("t".repeat(40)) }).promise;
});

test("the wait for CI on the candidate is bounded", async () => {
  let clock = 0;
  const { promise } = check({ [runsPath]: [{ workflow_runs: [run("queued", null)] }] }, { timeoutMs: 60000, now: () => (clock += 30000) });
  await assert.rejects(promise, /Timed out waiting for CI on the release candidate/);
});
