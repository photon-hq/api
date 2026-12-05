#!/usr/bin/env node
// A release candidate is tested once. The release app pushes each candidate to
// the release-candidate branch, and CI runs every job on that push. The
// promotion pull request (release-candidate -> main) and the merge commit it
// creates on main carry the candidate's tree, so CI does not test that tree
// again: its promotion job runs this script, and every other job skips.
//
//   find         Writes promotion=true and candidate=<sha> when this run is the
//                promotion pull request (head release-candidate in this
//                repository, base main) or the push of its merge commit to main
//                (two parents, and CI ran on the second one's release-candidate
//                push). Otherwise it writes promotion=false, and every job runs.
//   check SHA    Waits for CI on the candidate's release-candidate push, then
//                fails unless that run passed and this run's commit has the
//                candidate's tree.
//
// Usage: node tools/publish/promotion.mjs find|check SHA
// Reads the run's GITHUB_* variables and GH_TOKEN (contents and actions: read).
import assert from "node:assert/strict";
import { appendFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const candidateBranch = "release-candidate";
const workflow = "ci.yml";
const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
const latest = (runs) => [...runs].sort((a, b) => b.run_number - a.run_number || b.run_attempt - a.run_attempt)[0];

export function githubApi(token, fetcher = fetch) {
  assert.ok(token, "GH_TOKEN is required");
  return async (path) => {
    const response = await fetcher(`https://api.github.com${path}`, {
      redirect: "error", signal: AbortSignal.timeout(30000),
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "photon-api-ci" },
    });
    assert.ok(response.ok, `GitHub API ${path} failed: HTTP ${response.status}`);
    return response.json();
  };
}

/** CI runs of the candidate's push to the release-candidate branch. */
async function candidateRuns({ api, repository, candidate }) {
  const query = new URLSearchParams({ head_sha: candidate, event: "push", branch: candidateBranch, per_page: "100" });
  const { workflow_runs: runs } = await api(`/repos/${repository}/actions/workflows/${workflow}/runs?${query}`);
  return runs.filter((run) => run.head_sha === candidate && run.event === "push" && run.head_branch === candidateBranch);
}

/** The tested candidate this run promotes, or null when it is not a promotion. */
export async function findCandidate({ api, repository, eventName, ref, sha, event }) {
  if (eventName === "pull_request") {
    const { head, base } = event.pull_request;
    return head.repo?.full_name === repository && head.ref === candidateBranch && base.ref === "main" ? head.sha : null;
  }
  if (eventName !== "push" || ref !== "refs/heads/main") return null;
  const { parents } = await api(`/repos/${repository}/git/commits/${sha}`);
  if (parents.length !== 2) return null;
  const candidate = parents[1].sha;
  return (await candidateRuns({ api, repository, candidate })).length ? candidate : null;
}

/** The candidate's CI run passed, and `sha` has the candidate's tree. */
export async function checkCandidate({ api, repository, sha, candidate, timeoutMs = 90 * 60 * 1000, intervalMs = 30000, wait = sleep, now = Date.now, log = console.log }) {
  assert.match(candidate ?? "", /^[a-f0-9]{40}$/, "Full commit SHA of the candidate required");
  const deadline = now() + timeoutMs;
  for (;;) {
    const run = latest(await candidateRuns({ api, repository, candidate }));
    if (run?.status === "completed") {
      assert.equal(run.conclusion, "success", `CI on the release candidate ${candidate} ended ${run.conclusion}: ${run.html_url}`);
      log(`CI passed on the release candidate ${candidate}: ${run.html_url}`);
      break;
    }
    assert.ok(now() < deadline, `Timed out waiting for CI on the release candidate ${candidate}`);
    log(run ? `Waiting for CI on the release candidate: ${run.html_url}` : `Waiting for CI to start on the release candidate ${candidate}`);
    await wait(intervalMs);
  }
  const tree = async (commit) => (await api(`/repos/${repository}/git/commits/${commit}`)).tree.sha;
  assert.equal(await tree(sha), await tree(candidate),
    `The tree of ${sha} differs from the tested release candidate ${candidate}: main moved after the candidate was built, or the promotion changed it. Build a new candidate.`);
  log(`${sha} has the tree of the tested release candidate ${candidate}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [command, candidate] = process.argv.slice(2);
  const api = githubApi(process.env.GH_TOKEN);
  const repository = process.env.GITHUB_REPOSITORY;
  const sha = process.env.GITHUB_SHA;
  if (command === "find") {
    const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8"));
    const found = await findCandidate({ api, repository, eventName: process.env.GITHUB_EVENT_NAME, ref: process.env.GITHUB_REF, sha, event });
    console.log(found ? `This run promotes the release candidate ${found}; only the promotion check runs.` : "Not a promotion; every job runs.");
    if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `promotion=${Boolean(found)}\ncandidate=${found ?? ""}\n`);
  } else {
    assert.equal(command, "check", "Usage: promotion.mjs find|check SHA");
    await checkCandidate({ api, repository, sha, candidate });
  }
}
