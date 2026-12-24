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
| [references/evidence.md](references/evidence.md) | Measurements behind the rules, popular advice the rules leave out, and how to update them. |
| [evals/run.mjs](evals/run.mjs) | Generates the same briefs with and without the rules through the Claude Code CLI, then compares them. |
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
* **Visual Slop:** Separator characters (`a · b`), zero-padded numbering, all caps, colored left borders, gradients and glows, pulsing dots, sparkles icons, nested bordered boxes, extra max widths on text, curved chart lines, accented headline words, arrows on links, scroll reveals and hover lifts, starter content (`Acme Inc`).
* **UI Behavior:** Nested modals, font weight changes on hover or selection, vague buttons (`Submit`), vague errors (`Something went wrong`), text under inputs, clause headings (`Where you get them`).
* **English Patterns:** Negative-positive restatements (`Not just X, but Y`, `It's not X — it's Y`, `No X. Just Y.`, `Stop X. Start Y.`, `Built for X, not Y`), hype buzzwords, trailing `-ing` participle padding, stacked 1-3 word fragments, false ranges, rhetorical Q&A hooks, filler adverb openers, em-dash pivots, products that think (`It knows...`), repeated `rather than`, unsourced claims (`Trusted by 10,000+ teams`).

The linter reads markup, inline styles, and Tailwind classes. It does not read `.css` files, `<style>` blocks, or rendered layout.

## Changing a Rule

Edit [rules.md](rules.md) first; `SKILL.md` points to it. If code can detect the violation, add a check to `scripts/lint-copy.mjs`, a line marked `expect: <rule>` to `tests/fixtures/fail-visual.tsx`, and a near miss to `tests/fixtures/pass-visual.tsx`.

Run `node evals/run.mjs <outDir> base=- old=<old rules> new=rules.md` to compare versions. It uses your Claude account, so `--only settings,billing` keeps a check small. [references/evidence.md](references/evidence.md) has the update steps.

## Credits

Ideas and data from [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), [Impeccable](https://github.com/pbakaus/impeccable), [avoid-ai-design](https://github.com/funboy322/avoid-ai-design), [kill-ai-slop](https://github.com/yetone/kill-ai-slop), [unslop-ui](https://github.com/felipebasurto/unslop-ui), and [stop-slop](https://github.com/hardikpandya/stop-slop).

## Running Tests

```bash
npm test
```
