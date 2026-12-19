#!/usr/bin/env node
// STE tooling core (Node >=18, ESM, zero runtime dependencies).
// Subcommands: check [root] | init <target> [--force]
// Node is STE tooling only — never a dependency of user projects.

import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, statSync, cpSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, parse, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const MIN_NODE = 18;

function failFriendly(msg) {
  console.error(msg);
  console.error("STE tooling requires Node.js >= 18 (https://nodejs.org/).");
  console.error("Install Node, then re-run. STE projects do not depend on Node at runtime.");
}

function nodeOk() {
  const major = Number(process.versions.node.split(".")[0]);
  return major >= MIN_NODE;
}

class Errors {
  constructor() { this.list = []; this.count = 0; }
  add(msg) { this.list.push(msg); }
  bump(n = 1) { this.count += n; }
}

function toPosix(p) { return p.split(sep).join("/"); }

const SKIP_DIRS = new Set([".git", "node_modules", ".venv", "__pycache__", ".pytest_cache", ".ruff_cache", ".worktrees", "dist", "build"]);

function readText(root, rel) {
  const p = join(root, rel);
  if (!existsSync(p) || !statSync(p).isFile()) return null;
  return readFileSync(p, "utf8");
}

function frontmatter(text) {
  if (text == null) return null;
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return m ? m[1] : null;
}

const DEFAULT_BUDGET = {
  alwaysLoadedMaxTokens: 2000, agentsMaxLines: 100, adapterMaxLines: 20,
  stateMaxLines: 60, handoffMaxLines: 80, taskPacketMaxLines: 40,
};

function loadConfig(root) {
  const text = readText(root, "ste.config.json");
  const cfg = { profile: "mvp", steered: false, preset: "unset", budget: { ...DEFAULT_BUDGET }, gates: { tbdVerifyBlockedInProduction: true }, upgrade: { sourceRef: "upstream/main", operatorOwned: [] } };
  if (text == null) return cfg;
  try {
    const parsed = JSON.parse(text);
    return {
      ...cfg, ...parsed,
      budget: { ...DEFAULT_BUDGET, ...(parsed.budget ?? {}) },
      gates: { ...cfg.gates, ...(parsed.gates ?? {}) },
      upgrade: { ...cfg.upgrade, ...(parsed.upgrade ?? {}) },
    };
  } catch {
    return cfg;
  }
}

function walkMd(root, dirs) {
  const out = [];
  for (const d of dirs) {
    const base = join(root, d);
    if (!existsSync(base)) continue;
    const stack = [base];
    while (stack.length) {
      const cur = stack.pop();
      for (const e of readdirSync(cur, { withFileTypes: true })) {
        const full = join(cur, e.name);
        if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) stack.push(full); }
        else if (e.isFile() && e.name.endsWith(".md")) out.push(full);
      }
    }
  }
  return out;
}

// ---- check ---------------------------------------------------------------

const REQUIRED = [
  "AGENTS.md", "CLAUDE.md", "README.md", "VERIFY.md", "opencode.json", ".agents/skills.json",
  ".opencode/agents/lead.md", ".opencode/agents/architect.md", ".opencode/agents/research.md",
  ".opencode/agents/security.md", ".opencode/agents/verifier.md", ".opencode/agents/builder.md",
  ".opencode/commands/steer.md", ".opencode/commands/status.md", ".opencode/commands/plan.md",
  ".opencode/commands/task.md", ".opencode/commands/research.md", ".opencode/commands/verify.md",
  ".opencode/commands/handoff.md", ".opencode/commands/refactor.md",
  ".opencode/skills/steer/SKILL.md", ".opencode/skills/task-protocol/SKILL.md",
  ".opencode/skills/invariants/SKILL.md", ".opencode/skills/milestone-gate/SKILL.md",
  ".opencode/skills/verify/SKILL.md", ".opencode/skills/handoff/SKILL.md",
  "docs/project/agent-state.md", "docs/project/agent-contract.md", "docs/project/AUTONOMOUS_BUILDER.md",
  "docs/project/invariant-cheatsheet.md", "docs/project/clean-code-rules.md", "docs/project/architecture.md",
  "docs/project/requirements.md", "docs/project/code-ownership.md", "docs/project/REPO_BOUNDARY.md",
  "docs/project/RESEARCH_SOURCES.md", "docs/project/task-packet-template.md",
  "docs/project/decision-log.md", "docs/project/risk-register.md",
  "docs/adr/ADR-000-template.md", "docs/adr/ADR-001-ste-meta-architecture.md",
  "docs/presets/README.md", "docs/presets/generic.md", "docs/presets/fullstack-web.md",
  "docs/presets/frontend-web.md", "docs/presets/backend-api.md", "docs/presets/mobile.md",
  "docs/presets/desktop.md", "docs/presets/data-ml-ai.md", "docs/presets/cli-library.md",
  "docs/presets/automation-devops.md", "docs/presets/game-interactive.md",
  "docs/presets/systems-embedded.md", "docs/presets/custom.md",
  "docs/harnesses.md", "docs/i18n/README.md", "docs/i18n/id/README.md",
  "LICENSE", "CONTRIBUTING.md", "SECURITY.md", "CHANGELOG.md",
  "scripts/ste-init.ps1", "scripts/ste-init.sh",
  "examples/steer-transcript.md", "examples/cli-todo/README.md",
  "examples/cli-todo/pyproject.toml", "examples/cli-todo/STEERED-SNAPSHOT.md",
  "examples/cli-todo/src/todo_app/core.py", "examples/cli-todo/src/todo_app/store.py",
  "examples/cli-todo/src/todo_app/cli.py", "examples/cli-todo/tests/test_todo.py",
  ".github/workflows/ci.yml",
  ".github/PULL_REQUEST_TEMPLATE.md",
  ".github/ISSUE_TEMPLATE/bug_report.yml", ".github/ISSUE_TEMPLATE/feature_request.yml",
  ".github/ISSUE_TEMPLATE/config.yml",
  ".handoff/STATE.md", ".handoff/latest.md", ".handoff/plans/PLAN-REGISTER.md", ".handoff/tasks/TASK-INDEX.md",
  "docs/project/threat-model.md", ".github/dependabot.yml", "hooks/pre-commit",
  ".claude/settings.json",
  "ste.config.json", "docs/schemas/ste.config.schema.json", "docs/PROFILES.md",
  "docs/project/stack-selection.md", "docs/blueprints/README.md",
  "docs/blueprints/database.md", "docs/blueprints/auth.md", "docs/blueprints/secrets-management.md",
  "docs/blueprints/ci-cd.md", "docs/blueprints/infrastructure-as-code.md",
  "docs/blueprints/observability.md", "docs/blueprints/backup-rollback.md",
  "docs/blueprints/container.md", "docs/blueprints/orchestration.md",
  ".opencode/skills/mvp/SKILL.md", ".opencode/commands/mvp.md",
  ".opencode/skills/promote/SKILL.md", ".opencode/commands/promote.md",
  ".handoff/tasks/TASK-000-EXAMPLE.md", ".handoff/research/BRIEF-TEMPLATE.md",
  ".handoff/steering/STEER-TEMPLATE.md", "scripts/ste-check.ps1",
];

function testRequired(root, errs) {
  for (const rel of REQUIRED) {
    if (!existsSync(join(root, rel))) errs.add(`Missing required file: ${rel}`);
  }
  errs.bump(REQUIRED.length);
}

function parseJson(text, rel, errs) {
  try { return JSON.parse(text); }
  catch (e) { errs.add(`Invalid JSON in ${rel}: ${e.message}`); return null; }
}

function testJson(root, errs) {
  const parsed = {};
  for (const rel of ["opencode.json", ".agents/skills.json", ".claude/settings.json", "ste.config.json", "docs/schemas/ste.config.schema.json"]) {
    const text = readText(root, rel);
    if (text == null) continue;
    parsed[rel] = parseJson(text, rel, errs);
    errs.bump();
  }
  const cfg = parsed["opencode.json"];
  if (cfg) {
    const agentRel = `.opencode/agents/${cfg.default_agent}.md`;
    if (!existsSync(join(root, agentRel))) {
      errs.add(`opencode.json default_agent '${cfg.default_agent}' has no ${agentRel}`);
    }
    for (const [name, cmd] of Object.entries(cfg.command ?? {})) {
      const tpl = String(cmd.template ?? "");
      for (const m of tpl.matchAll(/\{file:([^}]+)\}/g)) {
        if (!existsSync(join(root, m[1]))) errs.add(`opencode.json command '${name}' references missing template file: ${m[1]}`);
      }
      if (cmd.agent && !existsSync(join(root, `.opencode/agents/${cmd.agent}.md`))) {
        errs.add(`opencode.json command '${name}' references missing agent: ${cmd.agent}`);
      }
    }
    errs.bump();
  }
  const manifest = parsed[".agents/skills.json"];
  if (manifest) {
    for (const entry of manifest.entries ?? []) {
      if (!entry.path) { errs.add(".agents/skills.json entry missing path"); continue; }
      if (!existsSync(join(root, entry.path))) errs.add(`.agents/skills.json entry path missing: ${entry.path}`);
    }
    errs.bump();
  }
}

function mdFiles(root) {
  const out = [];
  for (const n of ["AGENTS.md", "CLAUDE.md", "README.md", "VERIFY.md", "CONTRIBUTING.md", "SECURITY.md", "CHANGELOG.md"]) {
    const p = join(root, n);
    if (existsSync(p)) out.push(p);
  }
  return out.concat(walkMd(root, ["docs", ".opencode", ".github", "examples"]));
}

function testFrontmatter(root, errs) {
  for (const mode of ["skills", "agents"]) {
    const base = join(root, ".opencode", mode);
    if (!existsSync(base)) continue;
    for (const f of walkMd(root, [`.opencode/${mode}`])) {
      if (mode === "skills" && !f.endsWith("SKILL.md")) continue;
      const rel = toPosix(relative(root, f));
      const fm = frontmatter(readFileSync(f, "utf8"));
      if (fm == null) { errs.add(`Missing YAML frontmatter: ${rel}`); continue; }
      if (!/^description:\s*\S/m.test(fm)) errs.add(`Frontmatter missing description: ${rel}`);
      if (mode === "skills") {
        const declared = (fm.match(/^name:\s*(\S+)/m) ?? [])[1];
        if (!declared) errs.add(`Skill frontmatter missing name: ${rel}`);
        else if (declared !== f.split(sep).at(-2)) {
          errs.add(`Skill name '${declared}' does not match folder '${f.split(sep).at(-2)}': ${rel}`);
        }
      } else if (!/^mode:\s*\S/m.test(fm)) {
        errs.add(`Agent frontmatter missing mode: ${rel}`);
      }
      errs.bump();
    }
  }
  const commandsDir = join(root, ".opencode/commands");
  if (existsSync(commandsDir)) {
    for (const name of readdirSync(commandsDir).filter((n) => n.endsWith(".md"))) {
      if (!readFileSync(join(commandsDir, name), "utf8").trim()) {
        errs.add(`Empty command file: .opencode/commands/${name}`);
      }
      errs.bump();
    }
  }
}

const PATH_RE = /(?<![\w/\\.-])((?:docs|\.opencode|\.handoff|\.agents|\.github|examples|scripts)\/[A-Za-z0-9_./-]+\.(?:md|json|ps1|ya?ml|toml|sh))/g;

function isExampleSnapshot(rel, ref) {
  return rel.startsWith("examples/") &&
    (/^docs\/adr\/ADR-[^/]*-stack-[^/]*\.md$/.test(ref) || /^\.handoff\/steering\/STEER-[^/]*\.md$/.test(ref));
}

function testInternalPaths(root, errs) {
  for (const f of mdFiles(root)) {
    const rel = toPosix(relative(root, f));
    const text = readFileSync(f, "utf8");
    if (!text) continue;
    for (const m of text.matchAll(PATH_RE)) {
      const ref = m[1].replace(/\.$/, "");
      if (ref.includes("..") || ref.includes("<")) continue;
      if (!existsSync(join(root, ref)) && !isExampleSnapshot(rel, ref)) {
        errs.add(`Broken path reference '${ref}' in ${rel}`);
      }
      errs.bump();
    }
  }
}

function testI18n(root, errs) {
  const base = join(root, "docs/i18n");
  if (!existsSync(base)) return;
  for (const locale of readdirSync(base, { withFileTypes: true }).filter((e) => e.isDirectory())) {
    for (const f of walkMd(root, [`docs/i18n/${locale.name}`])) {
      const rel = toPosix(relative(root, f));
      const fm = frontmatter(readFileSync(f, "utf8"));
      if (fm == null) { errs.add(`Derived translation missing frontmatter: ${rel}`); continue; }
      for (const field of ["derived_from", "lang", "synced_rev"]) {
        if (!new RegExp(`^${field}:\\s*\\S`, "m").test(fm)) errs.add(`i18n header missing '${field}': ${rel}`);
      }
      const source = (fm.match(/^derived_from:\s*(\S+)/m) ?? [])[1];
      if (source && !existsSync(join(root, source))) errs.add(`i18n derived_from missing: '${source}' in ${rel}`);
      errs.bump();
    }
  }
}

function testSteeredState(root, errs) {
  const text = readText(root, "docs/project/agent-state.md");
  if (text == null) return;
  const fm = frontmatter(text);
  if (fm == null) { errs.add("agent-state.md missing frontmatter"); return; }
  const cfg = loadConfig(root);
  const steered = cfg.steered === true;
  const preset = String(cfg.preset ?? "");
  const mirrorSteered = fm.match(/^steered:\s*(true|false)\s*$/m);
  const mirrorPreset = fm.match(/^preset:\s*"?([^"\r\n]+)"?/m);
  if (mirrorSteered && (mirrorSteered[1] === "true") !== steered) {
    errs.add(`agent-state.md mirror 'steered: ${mirrorSteered[1]}' conflicts with ste.config.json steered=${steered} (config is SSOT)`);
  }
  if (mirrorPreset && mirrorPreset[1].trim() !== preset) {
    errs.add(`agent-state.md mirror 'preset: ${mirrorPreset[1].trim()}' conflicts with ste.config.json preset=${preset} (config is SSOT)`);
  }
  let markers = 0;
  const hits = [];
  for (const rel of ["VERIFY.md", "docs/project/invariant-cheatsheet.md"]) {
    const t = readText(root, rel);
    if (t == null) continue;
    const c = (t.match(/TBD-PRESET/g) ?? []).length;
    if (c > 0) { hits.push(`${rel} (${c})`); markers += c; }
  }
  if (steered) {
    if (markers > 0) errs.add(`steered: true but TBD-PRESET markers remain in: ${hits.join(", ")}`);
    if (!preset || preset === "unset") errs.add("steered: true requires a preset in agent-state.md");
    else if (!existsSync(join(root, `docs/presets/${preset}.md`))) errs.add(`steered: true but preset '${preset}' has no docs/presets/${preset}.md`);
    const adrDir = join(root, "docs/adr");
    const stackAdrs = existsSync(adrDir) ? readdirSync(adrDir).filter((n) => /^ADR-.*-stack-.*\.md$/.test(n)) : [];
    if (stackAdrs.length === 0) errs.add("steered: true requires a stack ADR: docs/adr/ADR-<NNN>-stack-<slug>.md");
  }
  console.log(`state: steered=${steered} preset=${preset} tbd-preset-markers=${markers}`);
  errs.bump();
}

// ---- budget & mandate (T3) ------------------------------------------------

const ALWAYS_LOADED = ["AGENTS.md", "CLAUDE.md", ".handoff/STATE.md"];

function testBudget(root, errs) {
  const b = loadConfig(root).budget;
  const files = new Map();
  const addFile = (rel) => {
    if (files.has(rel)) return;
    const t = readText(root, rel);
    if (t == null) { errs.add(`Always-loaded file missing: ${rel}`); return; }
    files.set(rel, t);
  };
  for (const rel of ALWAYS_LOADED) addFile(rel);
  const cfgText = readText(root, "opencode.json");
  if (cfgText) {
    try { for (const p of JSON.parse(cfgText).instructions ?? []) addFile(p); } catch { /* reported by testJson */ }
  }
  let total = 0;
  for (const [rel, t] of files) {
    const tok = Math.round(t.length / 4);
    const lines = t.trimEnd().split(/\r?\n/).length;
    total += tok;
    console.log(`budget: ${rel} ${lines} lines, ~${tok} tokens`);
    const limit = rel === "AGENTS.md" ? b.agentsMaxLines : rel === "CLAUDE.md" ? b.adapterMaxLines : rel === ".handoff/STATE.md" ? b.stateMaxLines : null;
    if (limit && lines > limit) errs.add(`${rel} exceeds ${limit} lines (${lines})`);
    errs.bump();
  }
  console.log(`budget: total ~${total} / ${b.alwaysLoadedMaxTokens} tokens`);
  if (total > b.alwaysLoadedMaxTokens) errs.add(`Always-loaded context exceeds budget: ~${total} > ${b.alwaysLoadedMaxTokens} tokens`);
  errs.bump();
}

function testInvariantsMandate(root, errs) {
  const t = readText(root, ".opencode/skills/task-protocol/SKILL.md");
  if (t == null) return;
  if (!t.includes("INVARIANTS-BEFORE-BUILDER") || !t.includes("invariant-cheatsheet.md")) {
    errs.add("task-protocol missing INVARIANTS-BEFORE-BUILDER mandate (must reference invariant-cheatsheet.md)");
  }
  errs.bump();
}

function testLineBudgets(root, errs) {
  const b = loadConfig(root).budget;
  for (const [rel, max] of [[".handoff/latest.md", b.handoffMaxLines], [".handoff/STATE.md", b.stateMaxLines]]) {
    const t = readText(root, rel);
    if (t == null) continue;
    const lines = t.trimEnd().split(/\r?\n/).length;
    if (lines > max) errs.add(`${rel} exceeds ${max} lines (${lines}); compact per handoff skill`);
    errs.bump();
  }
}

function testTemplateFence(root, errs) {
  const t = readText(root, "docs/project/task-packet-template.md");
  if (t == null) return;
  const max = loadConfig(root).budget.taskPacketMaxLines;
  const fences = [];
  t.split(/\r?\n/).forEach((l, i) => { if (l.startsWith("```")) fences.push(i); });
  if (fences.length < 2) { errs.add("task-packet-template.md missing fenced template block"); return; }
  const body = fences[1] - fences[0] - 1;
  if (body > max) errs.add(`task-packet-template.md fence body exceeds ${max} lines (${body})`);
  errs.bump();
}

// ---- config schema (T6) --------------------------------------------------

const CONFIG_ENUMS = {
  profile: ["mvp", "production"],
  "language.canonical": ["en"],
  version: [1],
};

function getPath(obj, dotted) {
  return dotted.split(".").reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);
}

function testConfigSchema(root, errs) {
  const text = readText(root, "ste.config.json");
  if (text == null) return;
  let cfg;
  try { cfg = JSON.parse(text); } catch { errs.add("Invalid JSON in ste.config.json"); return; }
  for (const [dotted, allowed] of Object.entries(CONFIG_ENUMS)) {
    const v = getPath(cfg, dotted);
    if (!allowed.includes(v)) errs.add(`ste.config.json '${dotted}' must be one of [${allowed.join(", ")}] (got ${JSON.stringify(v)})`);
  }
  const b = cfg.budget ?? {};
  for (const [k, v] of Object.entries(b)) {
    if (!Number.isInteger(v) || v <= 0) errs.add(`ste.config.json budget.${k} must be a positive integer (got ${JSON.stringify(v)})`);
  }
  if (!Array.isArray(cfg.upgrade?.operatorOwned)) errs.add("ste.config.json upgrade.operatorOwned must be an array");
  if (cfg.steered) {
    const adrs = existsSync(join(root, "docs/adr")) ? readdirSync(join(root, "docs/adr")) : [];
    if (!adrs.some((n) => /-stack-.*\.md$/.test(n))) errs.add("ste.config.json steered=true requires a stack ADR");
  }
  console.log(`config: profile=${cfg.profile} preset=${cfg.preset} steered=${cfg.steered}`);
  errs.bump();
}

// ---- upgrade (T6) --------------------------------------------------------

function isOperatorOwned(rel, patterns) {
  return patterns.some((p) => {
    if (p.endsWith("/*") || p.endsWith("/")) {
      const base = p.replace(/\/\*?$/, "");
      return rel === base || rel.startsWith(base + "/");
    }
    if (p.includes("*")) {
      const re = new RegExp("^" + p.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$");
      return re.test(rel);
    }
    return rel === p;
  });
}

function gitOut(args, cwd) {
  const r = spawnSync("git", args, { cwd, encoding: "utf8" });
  return r.status === 0 ? r.stdout : null;
}

function runUpgrade(root, dryRun) {
  const cfg = loadConfig(root);
  const ref = cfg.upgrade.sourceRef || "upstream/main";
  const owned = cfg.upgrade.operatorOwned || [];
  const source = gitOut(["rev-parse", "--verify", ref], root);
  if (source == null) { console.error(`upgrade: ref '${ref}' not found. Fetch it first (git fetch upstream).`); return 2; }
  const changed = gitOut(["diff", "--name-only", "HEAD", source.trim()], root);
  if (changed == null) { console.error("upgrade: git diff failed (is this a git repo?)"); return 2; }
  const files = changed.split(/\r?\n/).filter(Boolean);
  const toUpdate = files.filter((f) => !isOperatorOwned(f, owned));
  const skipped = files.filter((f) => isOperatorOwned(f, owned));
  console.log(`upgrade: ${ref} (${source.trim().slice(0, 8)}): ${files.length} changed file(s)`);
  for (const f of skipped) console.log(`  SKIP (operator-owned): ${f}`);
  for (const f of toUpdate) console.log(`  ${dryRun ? "WOULD UPDATE" : "UPDATE"}: ${f}`);
  if (!dryRun) {
    for (const f of toUpdate) {
      const blob = spawnSync("git", ["show", `${source.trim()}:${f}`], { cwd: root, encoding: "utf8" });
      if (blob.status !== 0) continue;
      mkdirSync(dirname(join(root, f)), { recursive: true });
      writeFileSync(join(root, f), blob.stdout);
    }
    console.log("upgrade: done. Review the diff, then run node scripts/ste.mjs check.");
  } else {
    console.log("upgrade: dry run only (add --apply to write).");
  }
  return 0;
}

// ---- evidence & grounding (T7) -------------------------------------------

function testEvidence(root, errs) {
  const idx = readText(root, ".handoff/tasks/TASK-INDEX.md");
  if (idx == null) return;
  for (const line of idx.split(/\r?\n/)) {
    const cells = line.split("|").map((c) => c.trim().replace(/`/g, ""));
    if (cells.length < 6 || !/^TASK-/.test(cells[1]) || !/^(DONE|CLOSED|COMPLETED)$/i.test(cells[4])) continue;
    const id = cells[1];
    const ev = readText(root, `.handoff/evidence/${id}.md`);
    if (ev == null) { errs.add(`Task ${id} is done but .handoff/evidence/${id}.md is missing`); continue; }
    const fields = [["exit", /^\s*-\s*exit:\s*-?\d+/m], ["timestamp", /^\s*-\s*timestamp:/m], ["commit", /^\s*-\s*commit:\s*[0-9a-f]{7,40}/m]];
    for (const [label, re] of fields) {
      if (!re.test(ev)) errs.add(`Evidence ${id} missing '${label}' field`);
    }
    errs.bump();
  }
}

function testHandoffClaims(root, errs) {
  const t = readText(root, ".handoff/latest.md");
  if (t == null) return;
  if (!/^\|\s*Claim\s*\|/mi.test(t)) errs.add(".handoff/latest.md missing Claims to Evidence table (handoff skill)");
  errs.bump();
}

function testTbdVerify(root, errs) {
  const v = readText(root, "VERIFY.md");
  if (v == null) return;
  const count = (v.match(/TBD-VERIFY/g) ?? []).length;
  const cfg = readText(root, "ste.config.json");
  let profile = "mvp";
  if (cfg) { try { profile = JSON.parse(cfg).profile ?? "mvp"; } catch { /* reported by testJson when required */ } }
  console.log(`verify: profile=${profile} tbd-verify-markers=${count}`);
  if (profile === "production" && count > 0) errs.add(`production profile: ${count} TBD-VERIFY placeholder(s) in VERIFY.md`);
  errs.bump();
}

// ---- command detection ---------------------------------------------------

function runDetect(root) {
  const found = [];
  const add = (cmd, src) => { if (!found.some((f) => f.cmd === cmd)) found.push({ cmd, src }); };
  const pkg = readText(root, "package.json");
  if (pkg) {
    try {
      const scripts = JSON.parse(pkg).scripts ?? {};
      for (const k of ["test", "lint", "typecheck", "build", "check"]) if (scripts[k]) add(`npm run ${k}`, `package.json#scripts.${k}`);
    } catch { /* invalid JSON reported by check */ }
  }
  const py = readText(root, "pyproject.toml");
  if (py) {
    if (/\bpytest\b/.test(py)) add("uv run pytest -q", "pyproject.toml (pytest)");
    if (/\bruff\b/.test(py)) add("uv run ruff check .", "pyproject.toml (ruff)");
    if (/\bpyright\b/.test(py)) add("uv run pyright", "pyproject.toml (pyright)");
  }
  if (readText(root, "Cargo.toml")) {
    add("cargo test", "Cargo.toml"); add("cargo clippy -- -D warnings", "Cargo.toml"); add("cargo fmt --check", "Cargo.toml");
  }
  if (readText(root, "go.mod")) { add("go test ./...", "go.mod"); add("go vet ./...", "go.mod"); }
  const mk = readText(root, "Makefile");
  if (mk) {
    if (/^test:/m.test(mk)) add("make test", "Makefile#test");
    if (/^lint:/m.test(mk)) add("make lint", "Makefile#lint");
  }
  for (const f of found) console.log(`DETECTED: ${f.cmd}  <- ${f.src}`);
  if (found.length === 0) console.log("DETECTED: none (no supported manifest commands found)");
  const v = readText(root, "VERIFY.md");
  if (v) console.log(`TBD-VERIFY markers in VERIFY.md: ${(v.match(/TBD-VERIFY/g) ?? []).length}`);
  return 0;
}

function runCheck(root) {
  const errs = new Errors();
  testRequired(root, errs);
  testJson(root, errs);
  testFrontmatter(root, errs);
  testInternalPaths(root, errs);
  testI18n(root, errs);
  testSteeredState(root, errs);
  testBudget(root, errs);
  testInvariantsMandate(root, errs);
  testLineBudgets(root, errs);
  testTemplateFence(root, errs);
  testConfigSchema(root, errs);
  testEvidence(root, errs);
  testHandoffClaims(root, errs);
  testTbdVerify(root, errs);
  if (errs.list.length > 0) {
    for (const e of errs.list) console.log(`ERROR: ${e}`);
    console.log(`STE check FAILED: ${errs.list.length} error(s)`);
    return 1;
  }
  console.log(`STE check OK: ${errs.count} checks passed`);
  return 0;
}

// ---- secret scanning & audit (T4) ---------------------------------------

const SECRET_PATTERNS = [
  ["aws-access-key", /\bAKIA[0-9A-Z]{16}\b/],
  ["github-token", /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
  ["private-key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["slack-token", /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/],
  ["stripe-live-key", /\bsk_live_[A-Za-z0-9]{20,}\b/],
  ["generic-assignment", /(?:api[_-]?key|secret|token|password|passwd|pwd)\s*[:=]\s*["'][^"'\s]{8,}["']/i],
];

function walkFiles(root, dir = root, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) walkFiles(root, full, out);
    else if (e.isFile()) out.push(full);
  }
  return out;
}

function scanText(text, rel) {
  const hits = [];
  if (text.includes("\u0000")) return hits;
  text.split(/\r?\n/).forEach((line, i) => {
    for (const [rule, re] of SECRET_PATTERNS) {
      if (re.test(line)) hits.push({ rel, line: i + 1, rule });
    }
  });
  return hits;
}

function stagedFiles(root) {
  const r = spawnSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACM"], { cwd: root, encoding: "utf8" });
  if (r.status !== 0) return null;
  return r.stdout.split(/\r?\n/).filter(Boolean);
}

function scanTargets(root, staged) {
  const files = staged ? stagedFiles(root) : walkFiles(root).map((f) => toPosix(relative(root, f)));
  if (files == null) { console.error("secret-scan: git failed (not a repo?)"); return null; }
  const hits = [];
  for (const rel of files) {
    let text;
    if (staged) {
      const r = spawnSync("git", ["show", `:${rel}`], { cwd: root, encoding: "utf8" });
      if (r.status !== 0) continue;
      text = r.stdout;
    } else {
      if (!existsSync(join(root, rel))) continue;
      text = readFileSync(join(root, rel), "utf8");
    }
    hits.push(...scanText(text, rel));
  }
  return hits;
}

function runSecretScan(root, staged) {
  const gl = spawnSync("gitleaks", ["version"], { encoding: "utf8" });
  if (gl.status === 0) {
    console.log(`gitleaks found; running full dir scan (${staged ? "staged mode still scans the tree" : "tree"})`);
    const r = spawnSync("gitleaks", ["dir", "--no-banner", "--redact", "."], { cwd: root, stdio: "inherit" });
    return r.status ?? 1;
  }
  console.warn("WARNING: gitleaks not installed; using Node regex fallback (fewer rules). Install gitleaks for full coverage.");
  const hits = scanTargets(root, staged);
  if (hits == null) return 2;
  for (const h of hits) console.error(`SECRET? ${h.rel}:${h.line} (${h.rule})`);
  if (hits.length > 0) { console.error(`secret-scan FAILED: ${hits.length} finding(s)`); return 1; }
  console.log("secret-scan OK: no matches (regex fallback)");
  return 0;
}

function runAudit(root) {
  const problems = [];
  const pkg = readText(root, "package.json");
  if (pkg) {
    const p = JSON.parse(pkg);
    const deps = Object.keys(p.dependencies ?? {});
    const dev = Object.keys(p.devDependencies ?? {});
    console.log(`audit: ${deps.length} runtime dependencies, ${dev.length} dev dependencies`);
    if ((deps.length > 0 || dev.length > 0) && !existsSync(join(root, "package-lock.json"))) {
      problems.push("dependencies declared without package-lock.json; cannot audit - commit a lockfile");
    }
  }
  console.log(`audit: LICENSE ${existsSync(join(root, "LICENSE")) ? "present" : "MISSING"}`);
  if (!existsSync(join(root, "LICENSE"))) problems.push("LICENSE missing");
  const logDirs = [".handoff", "logs"].filter((d) => existsSync(join(root, d)));
  let secretHits = 0;
  for (const f of logDirs.flatMap((d) => walkFiles(root, join(root, d)))) {
    if (!f.endsWith(".md") && !f.endsWith(".log") && !f.endsWith(".jsonl")) continue;
    secretHits += scanText(readFileSync(f, "utf8"), toPosix(relative(root, f))).length;
  }
  console.log(`audit: secrets in logs/handoff: ${secretHits}`);
  if (secretHits > 0) problems.push(`${secretHits} possible secret(s) in logs/handoff`);
  console.log("audit: SBOM (optional, zero-dep): npm sbom --sbom-format=cyclonedx > sbom.json");
  if (problems.length > 0) { for (const p of problems) console.error(`AUDIT: ${p}`); return 1; }
  console.log("audit OK");
  return 0;
}

function runHooks(root, install) {
  if (install) {
    const r = spawnSync("git", ["config", "core.hooksPath", "hooks"], { cwd: root, stdio: "inherit" });
    if (r.status !== 0) { console.error("hooks: git config failed (is this a git repo?)"); return 2; }
    console.log("hooks: installed core.hooksPath=hooks");
  }
  const r = spawnSync("git", ["config", "--get", "core.hooksPath"], { cwd: root, encoding: "utf8" });
  console.log(`hooks: core.hooksPath=${(r.stdout ?? "").trim() || "(unset)"}`);
  return 0;
}

// ---- init ----------------------------------------------------------------

const SKIP_TOP = new Set([".git", ".worktrees"]);

function runInit(srcRoot, target, force) {
  const dest = resolve(target);
  const repoReal = lstatSync(srcRoot).isSymbolicLink() ? resolve(srcRoot) : srcRoot;
  if (dest === repoReal || dest === parse(dest).root) {
    console.error(`Refusing to initialize into '${dest}': target must not be the template root or a filesystem root.`);
    return 1;
  }
  if (existsSync(dest) && readdirSync(dest).length > 0 && !force) {
    console.error(`Target '${dest}' is not empty. Re-run with --force to overwrite template files.`);
    return 1;
  }
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(srcRoot)) {
    if (SKIP_TOP.has(name)) continue;
    cpSync(join(srcRoot, name), join(dest, name), { recursive: true, force: true });
  }
  console.log(`Initialized STE project at: ${dest}`);
  console.log("");
  console.log("Next steps:");
  console.log("  1. Open the project in your agent CLI (OpenCode, Claude Code, Codex CLI, Antigravity, omp, or generic).");
  console.log("  2. OpenCode/omp: run /steer. Others: say 'Follow .opencode/skills/steer/SKILL.md'.");
  console.log("  3. Answer intake, then /plan -> /task -> build -> /verify.");
  const check = join(dest, "scripts/ste.mjs");
  if (existsSync(check)) {
    const r = spawnSync(process.execPath, [check, "check", dest], { stdio: "inherit" });
    if (r.status !== 0) { console.error(`ste-check failed in initialized project (exit ${r.status}).`); return 1; }
  }
  return 0;
}

// ---- main ----------------------------------------------------------------

function main(argv) {
  const [cmd, ...rest] = argv;
  if (!nodeOk()) {
    failFriendly(`STE tooling needs Node.js >= ${MIN_NODE}; found v${process.versions.node}.`);
    return 2;
  }
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const repoRoot = resolve(scriptDir, "..");
  if (cmd === "check") {
    const root = rest[0] ? resolve(rest[0]) : repoRoot;
    return runCheck(root);
  }
  if (cmd === "init") {
    const target = rest.find((a) => !a.startsWith("-"));
    if (!target) { console.error("Usage: ste.mjs init <target-dir> [--force]"); return 2; }
    return runInit(repoRoot, target, rest.includes("--force"));
  }
  if (cmd === "detect") {
    return runDetect(rest[0] ? resolve(rest[0]) : repoRoot);
  }
  if (cmd === "secret-scan") {
    return runSecretScan(rest[0] && !rest[0].startsWith("-") ? resolve(rest[0]) : repoRoot, rest.includes("--staged"));
  }
  if (cmd === "audit") {
    return runAudit(rest[0] ? resolve(rest[0]) : repoRoot);
  }
  if (cmd === "hooks") {
    return runHooks(repoRoot, rest.includes("--install"));
  }
  if (cmd === "upgrade") {
    return runUpgrade(repoRoot, !rest.includes("--apply"));
  }
  console.error("Usage: ste.mjs check [root] | detect [root] | secret-scan [root] [--staged] | audit [root] | hooks [--install] | upgrade [--apply] | init <target> [--force]");
  return 2;
}

process.exit(main(process.argv.slice(2)));
