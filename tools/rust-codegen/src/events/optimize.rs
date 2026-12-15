use std::{
    collections::{BTreeMap, BTreeSet},
    fmt::Write,
    ops::Range,
};

use anyhow::{Context, Result};
use syn::{
    BinOp, Expr, ExprBinary, ExprIf, ExprMethodCall, ImplItem, Item, ItemEnum, ItemFn, ItemImpl,
    ItemMod, Lit, Meta, Pat, Stmt, Token, Type, punctuated::Punctuated, spanned::Spanned,
};

type Edit = (Range<usize>, String);

pub(super) fn optimize(source: &str) -> Result<String> {
    let module: ItemMod = syn::parse_str(source)?;
    let (_, items) = module
        .content
        .context("expected the emitted event model module")?;
    let enums: BTreeMap<_, _> = items
        .iter()
        .filter_map(|item| match item {
            Item::Enum(item) => Some((item.ident.to_string(), item)),
            _ => None,
        })
        .collect();
    let mut edits = constant_edits(source, &items)?;
    for item in &items {
        let Item::Impl(item) = item else { continue };
        let Type::Path(ty) = &*item.self_ty else {
            continue;
        };
        let Some(name) = ty.path.get_ident().map(ToString::to_string) else {
            continue;
        };
        let Some(model) = enums.get(&name) else {
            continue;
        };
        let Some(method) = deserialize_method(item) else {
            continue;
        };
        let Some(dispatch) = Discriminator::from_trial(model, &method.block.stmts) else {
            continue;
        };
        edits.push((method.block.span().byte_range(), dispatch.render()));
    }

    let mut output = source.to_owned();
    edits.sort_unstable_by_key(|(span, _)| span.start);
    for (span, replacement) in edits.into_iter().rev() {
        output.replace_range(span, &replacement);
    }
    Ok(output)
}

fn deserialize_method(item: &ItemImpl) -> Option<&syn::ImplItemFn> {
    let (path, _) = item.trait_.as_ref()?;
    (path.segments.last()?.ident == "Deserialize").then_some(())?;
    item.items.iter().find_map(|item| match item {
        ImplItem::Fn(method) if method.sig.ident == "deserialize" => Some(method),
        _ => None,
    })
}

struct Discriminator {
    keys: Vec<String>,
    variants: BTreeMap<Vec<String>, String>,
}

impl Discriminator {
    fn from_trial(model: &ItemEnum, stmts: &[Stmt]) -> Option<Self> {
        let pass = stmts.iter().find_map(|stmt| match stmt {
            Stmt::Local(local) if matches!(&local.pat, Pat::Ident(pat) if pat.ident == "pass") => {
                local.init.as_ref()
            }
            _ => None,
        })?;
        let Expr::Closure(pass) = &*pass.expr else {
            return None;
        };
        let Expr::Block(body) = &*pass.body else {
            return None;
        };
        let mut keys = Vec::new();
        let mut variants = BTreeMap::new();
        for stmt in &body.block.stmts {
            let Stmt::Expr(Expr::If(branch), _) = stmt else {
                continue;
            };
            let guard = trial_guard(branch)?;
            let mut tags = BTreeMap::new();
            read_tags(guard, &mut tags)?;
            let branch_keys = tags.keys().cloned().collect::<Vec<_>>();
            if keys.is_empty() {
                keys = branch_keys;
            } else if keys != branch_keys {
                return None;
            }
            let variant = selected_variant(branch)?;
            if !model.variants.iter().any(|member| member.ident == variant)
                || variants
                    .insert(tags.into_values().collect(), variant)
                    .is_some()
            {
                return None;
            }
        }
        let names: BTreeSet<_> = variants.values().collect();
        (variants.len() > 1 && names.len() == variants.len() && names.len() == model.variants.len())
            .then_some(Self { keys, variants })
    }

    fn render(&self) -> String {
        let selectors = self
            .keys
            .iter()
            .map(|key| format!("value.get({key:?}).and_then(serde_json::Value::as_str)"));
        let selector = tuple(selectors);
        let mut out = format!(
            "{{\n            let value = serde_json::Value::deserialize(deserializer)?;\n            match {selector} {{\n"
        );
        for (tags, variant) in &self.variants {
            let pattern = tuple(tags.iter().map(|tag| format!("Some({tag:?})")));
            writeln!(
                out,
                "                {pattern} => serde::Deserialize::deserialize(&value)\n                    .map(Self::{variant})\n                    .map_err(serde::de::Error::custom),"
            )
            .unwrap();
        }
        out.push_str("                _ => Err(serde::de::Error::custom(\"unrecognized event model discriminator\")),\n            }\n        }");
        out
    }
}

fn tuple(elements: impl Iterator<Item = String>) -> String {
    let elements: Vec<_> = elements.collect();
    if elements.len() == 1 {
        elements.into_iter().next().unwrap()
    } else {
        format!("({})", elements.join(", "))
    }
}

fn trial_guard(branch: &ExprIf) -> Option<&Expr> {
    let Expr::Let(candidate) = &*branch.cond else {
        return None;
    };
    let flatten = method(&candidate.expr, "flatten")?;
    let then = method(&flatten.receiver, "then")?;
    let Expr::Closure(attempt) = then.args.first()? else {
        return None;
    };
    let Expr::Call(attempt) = &*attempt.body else {
        return None;
    };
    let Expr::Paren(attempt) = &*attempt.func else {
        return None;
    };
    let Expr::Closure(attempt) = &*attempt.expr else {
        return None;
    };
    let Expr::Block(attempt) = &*attempt.body else {
        return None;
    };
    let [Stmt::Local(candidate), Stmt::Expr(Expr::If(_), None)] = &attempt.block.stmts[..] else {
        return None;
    };
    let clone = method(&candidate.init.as_ref()?.expr, "clone")?;
    if !is_path(&clone.receiver, "value") || !clone.args.is_empty() {
        return None;
    }
    let Expr::Paren(guard) = &*then.receiver else {
        return None;
    };
    let Expr::Binary(ExprBinary {
        left,
        op: BinOp::Or(_),
        right,
        ..
    }) = &*guard.expr
    else {
        return None;
    };
    let Expr::Unary(left) = &**left else {
        return None;
    };
    (matches!(left.op, syn::UnOp::Not(_)) && is_path(&left.expr, "keyed")).then_some(right)
}

fn selected_variant(branch: &ExprIf) -> Option<String> {
    let Stmt::Expr(Expr::If(replace), _) = branch.then_branch.stmts.last()? else {
        return None;
    };
    let [Stmt::Expr(Expr::Assign(selected), _)] = &replace.then_branch.stmts[..] else {
        return None;
    };
    if !is_path(&selected.left, "selected") {
        return None;
    }
    let Expr::Call(some) = &*selected.right else {
        return None;
    };
    let Expr::Tuple(pair) = some.args.first()? else {
        return None;
    };
    let Expr::Call(constructor) = pair.elems.last()? else {
        return None;
    };
    let Expr::Path(constructor) = &*constructor.func else {
        return None;
    };
    Some(constructor.path.segments.last()?.ident.to_string())
}

fn read_tags(expr: &Expr, tags: &mut BTreeMap<String, String>) -> Option<()> {
    let Expr::Binary(binary) = expr else {
        return None;
    };
    if matches!(binary.op, BinOp::And(_)) {
        read_tags(&binary.left, tags)?;
        return read_tags(&binary.right, tags);
    }
    if !matches!(binary.op, BinOp::Eq(_)) {
        return None;
    }
    let read = method(&binary.left, "and_then")?;
    let Expr::Path(accessor) = read.args.first()? else {
        return None;
    };
    if accessor.path.segments.last()?.ident != "as_str" {
        return None;
    }
    let get = method(&read.receiver, "get")?;
    let Expr::Call(some) = &*binary.right else {
        return None;
    };
    if !is_path(&get.receiver, "value") || !is_path(&some.func, "Some") {
        return None;
    }
    tags.insert(string(get.args.first()?)?, string(some.args.first()?)?)
        .is_none()
        .then_some(())
}

fn is_path(expr: &Expr, name: &str) -> bool {
    matches!(expr, Expr::Path(path) if path.path.is_ident(name))
}

fn method<'a>(expr: &'a Expr, name: &str) -> Option<&'a ExprMethodCall> {
    match expr {
        Expr::MethodCall(method) if method.method == name => Some(method),
        _ => None,
    }
}

fn string(expr: &Expr) -> Option<String> {
    match expr {
        Expr::Lit(expr) => match &expr.lit {
            Lit::Str(literal) => Some(literal.value()),
            _ => None,
        },
        _ => None,
    }
}

fn constant_edits(source: &str, items: &[Item]) -> Result<Vec<Edit>> {
    let mut edits = Vec::new();
    let mut hooks = BTreeMap::new();
    let mut constants = BTreeSet::new();
    for item in items {
        let Item::Fn(function) = item else { continue };
        let Some((direction, literal)) = constant_hook(function) else {
            continue;
        };
        constants.insert(literal.clone());
        hooks.insert(function.sig.ident.to_string(), (direction, literal));
        edits.push((whole_line(source, item.span().byte_range()), String::new()));
    }
    if hooks.is_empty() {
        return Ok(edits);
    }

    let values: Vec<_> = constants.into_iter().collect();
    for item in items {
        let Item::Struct(model) = item else { continue };
        for field in &model.fields {
            for attr in field
                .attrs
                .iter()
                .filter(|attr| attr.path().is_ident("serde"))
            {
                let args = attr.parse_args_with(Punctuated::<Meta, Token![,]>::parse_terminated)?;
                for arg in args {
                    let Meta::NameValue(arg) = arg else { continue };
                    let (Some(name), true) = (
                        string(&arg.value),
                        arg.path.is_ident("serialize_with")
                            || arg.path.is_ident("deserialize_with"),
                    ) else {
                        continue;
                    };
                    if let Some((direction, literal)) = hooks.get(&name) {
                        let index = values.binary_search(literal).unwrap();
                        edits.push((
                            arg.value.span().byte_range(),
                            format!("\"constant_{direction}::<_, _, {index}>\""),
                        ));
                    }
                }
            }
        }
    }
    let offset = items
        .iter()
        .find(|item| matches!(item, Item::Trait(item) if item.ident == "ConstField"))
        .context("missing event model constant validation trait")?
        .span()
        .byte_range()
        .start;
    let mut shared = String::from("const CONSTANTS: &[&str] = &[\n");
    for value in values {
        writeln!(shared, "        {value:?},").unwrap();
    }
    shared.push_str("    ];\n");
    shared.push_str(CONSTANT_HELPERS);
    edits.push((offset..offset, shared));
    Ok(edits)
}

fn constant_hook(function: &ItemFn) -> Option<(&'static str, String)> {
    let name = function.sig.ident.to_string();
    if !name.starts_with("const_") {
        return None;
    }
    let direction = if name.ends_with("_ser") {
        "ser"
    } else if name.ends_with("_de") {
        let Stmt::Local(read) = function.block.stmts.first()? else {
            return None;
        };
        let Expr::Try(read) = &*read.init.as_ref()?.expr else {
            return None;
        };
        let Expr::Call(read) = &*read.expr else {
            return None;
        };
        let Expr::Path(read) = &*read.func else {
            return None;
        };
        (read.path.segments.last()?.ident == "deserialize").then_some(())?;
        "de"
    } else {
        return None;
    };
    let Stmt::Expr(Expr::If(check), _) = function.block.stmts.last()? else {
        return None;
    };
    let check = method(&check.cond, "matches_const")?;
    is_path(&check.receiver, "value").then_some(())?;
    Some((direction, string(check.args.first()?)?))
}

fn whole_line(source: &str, span: Range<usize>) -> Range<usize> {
    let start = source[..span.start]
        .rfind('\n')
        .map_or(0, |index| index + 1);
    let end = source[span.end..]
        .find('\n')
        .map_or(source.len(), |index| span.end + index + 1);
    if source[start..span.start].trim().is_empty() && source[span.end..end].trim().is_empty() {
        start..end
    } else {
        span
    }
}

const CONSTANT_HELPERS: &str = r#"
    fn validate_constant<const N: usize>(value: &impl ConstField) -> Result<(), String> {
        if value.matches_const(CONSTANTS[N]) {
            Ok(())
        } else {
            Err(format!("expected the constant {:?}", CONSTANTS[N]))
        }
    }
    fn constant_de<'de, D, T, const N: usize>(deserializer: D) -> Result<T, D::Error>
    where
        D: serde::Deserializer<'de>,
        T: serde::Deserialize<'de> + ConstField,
    {
        let value = T::deserialize(deserializer)?;
        validate_constant::<N>(&value).map_err(serde::de::Error::custom)?;
        Ok(value)
    }
    fn constant_ser<S, T, const N: usize>(value: &T, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: serde::Serializer,
        T: serde::Serialize + ConstField,
    {
        validate_constant::<N>(value).map_err(serde::ser::Error::custom)?;
        value.serialize(serializer)
    }

    "#;

#[cfg(test)]
mod tests {
    use super::optimize;

    fn trial(second_tag: &str, normalize: &str) -> String {
        let attempt = |name, tag, normalize| {
            format!(
                r#"if let Some(inner) = (!keyed
                    || value.get("type").and_then(serde_json::Value::as_str) == Some({tag:?}))
                    .then(|| (|| -> Option<{name}> {{
                        let candidate = value.clone();
                        {normalize}
                        if strict {{
                            super::support::strictly(|| serde_json::from_value(candidate)).ok()
                        }} else {{
                            serde_json::from_value(candidate).ok()
                        }}
                    }})())
                    .flatten()
                {{
                    if replace {{
                        selected = Some((rank, Example::{name}(inner)));
                    }}
                }}"#
            )
        };
        format!(
            r#"pub mod event_models {{
                enum Example {{ Second(Second), First(First) }}
                impl<'de> serde::Deserialize<'de> for Example {{
                    fn deserialize<D>(deserializer: D) -> Result<Self, D::Error> {{
                        let pass = |strict: bool, keyed: bool| -> (usize, Selected) {{
                            {}
                            {}
                            (match_count, selected)
                        }};
                        select(pass)
                    }}
                }}
            }}"#,
            attempt("First", "one", ""),
            attempt("Second", second_tag, normalize),
        )
    }

    #[test]
    fn emits_a_direct_match_for_each_disjoint_literal() {
        let source = optimize(&trial("two", "")).unwrap();
        assert!(source.contains("Some(\"one\") => serde::Deserialize::deserialize(&value)\n                    .map(Self::First)"));
        assert!(source.contains("Some(\"two\") => serde::Deserialize::deserialize(&value)\n                    .map(Self::Second)"));
        assert!(!source.contains("value.clone()"));
    }

    #[test]
    fn keeps_trials_for_overlapping_tags_or_normalized_payloads() {
        for source in [trial("one", ""), trial("two", "normalize(&candidate);")] {
            assert_eq!(optimize(&source).unwrap(), source);
        }
    }
}
