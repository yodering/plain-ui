---
name: plain-ui
description: Remove AI slop from interfaces and English. Keeps UI minimal, copy short and literal, and layouts consistent. Use when building, redesigning, or reviewing React/HTML/Vue/Svelte components, settings screens, dashboards, forms, modals, charts, or landing pages, and when writing or editing UI copy, i18n JSON, or product docs.
---

# plain-ui

Users open an interface to act, scan, and leave. Put the controls, data, or concrete claim first.

**Read [rules.md](rules.md) before writing or reviewing anything.** It holds every rule. This file covers how to apply them.

## Modes

| Mode | Applies to | Rules |
| :--- | :--- | :--- |
| **App UI** | Settings, forms, dashboards, modals, tables | All of them. |
| **Marketing / Docs** | Landing pages, pricing, changelogs, READMEs, guides | All of them, except that a hero or feature may carry one supporting sentence and docs may explain. |

A direct user request or the project's design system wins over these rules.

## Building or Redesigning

1. Find the components, page container, and sibling pages the project already has.
2. For a large redesign, follow the Process rules and wait for a choice before coding.
3. Build the screen, then delete what the user can act without.
4. Run the audit below.

## Auditing

1. Run the linter. Mode is inferred from the path; override it with `--mode app` or `--mode marketing`.
   ```bash
   node scripts/lint-copy.mjs <path>
   ```
2. List every visible string and element on the screen: keep, cut, or rewrite. Cut first, then rewrite what remains.
3. Check what the linter can't see: repeated facts, proximity, alignment, layout shift, clickable rows, one primary button, one dominant element, URL state, and narrow widths. Use a rendered screen when one is available.
4. Apply each fix to sibling pages and delete the code it leaves unused.
5. Run the linter again. Fix every error, and judge each warning. A clean result means the detectable patterns are gone, so still do step 3.
6. Confirm that warnings about data loss, billing, and permissions are still visible.

## References

Load only what the task needs:
* [references/slot-budgets.md](references/slot-budgets.md): word limits per UI slot.
* [references/ui-microcopy.md](references/ui-microcopy.md): before/after rewrites for UI copy.
* [references/english-patterns.md](references/english-patterns.md): before/after rewrites for prose.
* [references/evidence.md](references/evidence.md): what has been measured, what the rules leave alone, and how to update them.
