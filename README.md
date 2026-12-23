# plain-ui

Model-agnostic skill, ruleset, and zero-dependency linter for removing AI slop from interfaces and English.

Built on three ideas:
1. **Users act before reading** (Carroll & Rosson, *Paradox of the Active User*; Chandler & Sweller, *Redundancy Effect*; Krug, *Omit Needless Words*).
2. **Content comes before framing.** Drop 3-layer title stacks (eyebrow + heading + explanatory subtitle), heading-echo descriptions, and helper text on self-evident controls.
3. **Deterministic checks beat long prompt banlists.** Keep prompt instructions short and positive; enforce exhaustive phrasing and structural rules in code.

## Contents

| Path | Purpose |
| :--- | :--- |
| [SKILL.md](SKILL.md) | Portable Agent Skill following the open `SKILL.md` spec (Claude Code, Codex, Cursor, Windsurf, Gemini CLI, Antigravity, Copilot). |
| [rules.md](rules.md) | Every rule: text, less UI, layout, behavior, consistency, English, and process. Drop-in for `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, or any chat system prompt. |
| [references/slot-budgets.md](references/slot-budgets.md) | Word caps and defaults per UI and landing-page slot. |
| [references/ui-microcopy.md](references/ui-microcopy.md) | Before/after rewrites for settings, modals, empty/error states, context leakage, and fake telemetry. |
| [references/english-patterns.md](references/english-patterns.md) | Rewrites for negative-positive restatements, participle padding, dramatic fragments, false ranges, and filler verbs. |
| [scripts/lint-copy.mjs](scripts/lint-copy.mjs) | Zero-dependency Node CLI linter for `.tsx`, `.jsx`, `.html`, `.vue`, `.svelte`, `.json`, `.md`, and `.mdx`. |
| [tests/run-tests.mjs](tests/run-tests.mjs) | Calibration suite with clean (`pass.*`) and slop (`fail.*`) fixtures. |

## Usage

### 1. Any Model / Chat Prompt
Paste [rules.md](rules.md) into your system prompt, `AGENTS.md`, `CLAUDE.md`, or `.cursor/rules/plain-ui.md`.

### 2. Any Agent Supporting `SKILL.md`
Copy this folder into your agent's skills directory (for example `~/.claude/skills/plain-ui`, `.agents/skills/plain-ui`, or `.cursor/skills/plain-ui`).

### 3. CLI Linter (No Dependencies Required)
Requires Node 18+:

```bash
# Scan a directory or file (mode inferred from filenames)
node scripts/lint-copy.mjs src/

# Force strict App UI rules (settings, dashboards, modals)
node scripts/lint-copy.mjs --mode app src/components/

# Force Marketing / Docs profile
node scripts/lint-copy.mjs --mode marketing content/

# JSON output for hooks or CI pipelines
node scripts/lint-copy.mjs --format json --strict src/
```

Exit codes: `0` when clean (or warnings only without `--strict`), `1` when errors are found (or warnings with `--strict`).

### 4. Git Pre-Commit or CI Check
Add to `.git/hooks/pre-commit` or any CI workflow:

```bash
node path/to/plain-ui/scripts/lint-copy.mjs src/
```

### 5. Optional Agent Post-Edit Hook
Any agent runtime that supports post-edit shell hooks can run `node scripts/lint-copy.mjs <edited-file>` after file writes so violations report back on the same turn.

## What the Linter Checks

* **UI Structure:** 3-layer title stacks (`eyebrow + heading + subtitle`), decorative monospace eyebrows (`// 01 — OVERVIEW`), heading-subtitle echo (`Manage your ...`), pulsing/static telemetry badges (`ACTIVE`, `SYSTEM READY`), decorative emoji prefixes.
* **UI Microcopy:** Control over-explanation (`Enable this switch if...`), context leakage (`100% Client-Side WebAssembly`, `Save as known people`), chatty states (`Oops!`, `You're all set`, `blank canvas`), redundant placeholders, routine exclamation marks.
* **Visual Slop:** Separator characters (`a · b`), zero-padded numbering, all caps, colored left borders, gradients and glows, pulsing dots, sparkles icons, nested bordered boxes, extra max widths on text, curved chart lines.
* **UI Behavior:** Nested modals, font weight changes on hover or selection, vague buttons (`Submit`), text under inputs.
* **English Patterns:** Negative-positive restatements (`Not just X, but Y`, `It's not X — it's Y`, `No X. Just Y.`, `Stop X. Start Y.`, `Built for X, not Y`), hype buzzwords, trailing `-ing` participle padding, stacked 1-3 word fragments, false ranges, rhetorical Q&A hooks, filler adverb openers, em-dash pivots.

The linter reads markup, inline styles, and Tailwind classes. It does not read `.css` files, `<style>` blocks, or rendered layout.

## Changing a Rule

Edit [rules.md](rules.md) first; `SKILL.md` points to it. If code can detect the violation, add a check to `scripts/lint-copy.mjs`, a line marked `expect: <rule>` to `tests/fixtures/fail-visual.tsx`, and a near miss to `tests/fixtures/pass-visual.tsx`.

## Running Tests

```bash
npm test
```
