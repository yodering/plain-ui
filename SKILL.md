---
name: plain-ui
description: Keep UI copy, microcopy, and website text content-first, concise, and free of LLM phrasing patterns. Use when writing or reviewing React/HTML/Vue/Svelte components, settings screens, dashboards, modals, landing pages, i18n JSON, or product docs.
---

# plain-ui

Users open an interface to act, scan, and leave. Put the controls, data, or concrete claim first. Cut meta-commentary, title stacks, and formulaic phrasing.

## Choose a Mode First

| Mode | Applies to | Standard |
| :--- | :--- | :--- |
| **App UI** | Settings, forms, dashboards, modals, tables, empty/error/loading states | Label + control. Omit subtitles and helper text unless a control has a non-obvious consequence (billing, data loss, restart, external visibility). |
| **Marketing / Docs** | Landing pages, pricing, changelogs, READMEs, guides | Concrete mechanism or measurable outcome. Direct affirmative sentences. |

## Core Rules

1. **Content-first headers.** Use one heading layer. Drop uppercase eyebrows, kickers, and subtitles that repeat the heading. Go straight from the title into the form, table, or controls.
2. **State what it is directly.** Write affirmative claims. Cut negative-positive restatements (stating what something is not before stating what it is).
3. **Name the user's object and outcome.** Remove backend details, tech stack mentions, schema names, and prompt constraints from user-facing strings.
4. **Trust standard controls.** A toggle, checkbox, or button label carries the meaning. If a control needs a sentence next to it, rewrite the label and delete the sentence.
5. **Reserve badges and status indicators for change.** Show badges only for abnormal or in-flight states (`Offline`, `Syncing`, `Failed`). Omit perpetual labels like `Active`, `Live`, or `Ready`, and pulsing dots on static elements.
6. **Keep states plain.**
   * **Empty:** `"No API keys yet"` + `[Create key]`
   * **Loading:** `"Loading invoices..."`
   * **Error:** What failed + next action in 1-2 sentences.
   * **Confirm modal:** Specific verb in title and button (`Delete project?` / `[Delete project]`).
7. **Match the product domain.** Removing generic SaaS templates does not mean switching to serif/oatmeal editorial styling or `//` monospace prefixes. Stay neutral and functional.

## Audit Workflow

When reviewing or tightening existing UI or web copy:

1. **Run the linter** to catch deterministic phrasing and structural patterns:
   ```bash
   node scripts/lint-copy.mjs <path>
   ```
   Use `--mode app` for product screens or `--mode marketing` for landing pages and docs (auto-detected by default).
2. **Extract visible strings** on the target screen into a short inventory:
   `Location | Current text | Action (Keep / Cut / Rewrite) | Replacement`
3. **Slash redundant chrome first.** Delete unneeded eyebrows, heading-echo subtitles, helper text on obvious toggles, and slogan stacks before rewriting what remains.
4. **Tighten remaining strings** against [references/slot-budgets.md](references/slot-budgets.md), [references/ui-microcopy.md](references/ui-microcopy.md), and [references/english-patterns.md](references/english-patterns.md).
5. **Re-run the linter** and confirm 0 errors. Verify that genuinely necessary warnings (irreversible actions, billing changes, permissions) remain clear.

## Reference Guides

Load only what the current task needs:
* [references/slot-budgets.md](references/slot-budgets.md) — Word limits and defaults per UI slot.
* [references/ui-microcopy.md](references/ui-microcopy.md) — Before/after rewrites for settings, modals, empty/error states, context leakage, and title stacks.
* [references/english-patterns.md](references/english-patterns.md) — Structural English patterns to rewrite (negative-positive restatements, participle padding, false ranges, rhetorical hooks).
