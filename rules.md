# Interface and Writing Rules

Paste this file into `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, Copilot instructions, or any system prompt.

## Text

- Delete all text the user can act without. Don't over-explain, especially with sublabels.
- Use words customers understand, with one term per concept on every surface. Keep codebase details, tech stack, prompt briefs, and field names out of the UI.
- Put helpful but secondary explanations in tooltips. Keep them off the page as sublabels or walls of text. Never hide something the user must know in a tooltip.
- Show each fact once per page.
- Give each input one label. Add a line below it only to show an error. Placeholders show an example (`alex@company.com`) or stay empty.
- Write plain, literal copy. No slogans, cute headings, or "X, not Y" phrasing.
- Buttons name the exact action (`Create key`, never `Submit`).
- No eyebrow labels, subtitles that narrate the heading, zero-padded numbering (`01`, `02`), or all caps.
- Never join words with separator characters (`word · word`, `a | b`). Use a layout that fits the content.
- Before an action that loses data, costs money, or exposes something, state the consequence in the label or the confirm dialog.

## Less UI

- Be as minimal as reasonably possible. A page shouldn't feel busy.
- Delete low-value data: unnecessary counts or timestamps, KPI tiles, and share bars, unless the user can act on them.
- Use the fewest borders possible, and never nest them.
- Never use a colored left border as an accent.
- Use a badge only for an exception the user must notice (`Offline`, `Payment failed`), never for the default case or plain metadata.
- Use color only for meaning.
- No glows, gradients, pulsing dots, emoji prefixes, or decorative icons.
- Never use `IconSparkles`. Pick an icon that matches the meaning.
- Hide a section that doesn't apply. Show an empty state with a CTA only when the user can add the missing data.

## Layout

- Use proximity: related items sit close together, and larger gaps between groups give the page visual breaks.
- Put each control next to the thing it changes.
- Keep the main content above the fold on a 14-inch laptop, and check narrow widths.
- Give each view one dominant element.
- Use the shared page container. Inside it, use the available width before wrapping or truncating, and don't add extra max widths to text.
- Align items exactly, and give sibling controls the same size.
- No layout shift: reserve space for loading, hover, and selected states, and never change font weight on selection.

## Behavior

- Make the full row clickable, with a cue that is visible before hover.
- Show a summary first, and cap long lists with `Show more`.
- Use one skeleton that matches the final layout. Never chain skeletons or flash an empty state while loading.
- Use one filled primary button per view.
- Never nest modals. Find or propose a different mechanism.
- Keep tabs and filters in the URL so views are shareable and survive a refresh.
- Empty: `No API keys yet` and `[Create key]`.
- Error: what failed and how to recover, in 1-2 sentences. No apologies or jokes.
- Confirm: the exact action in both title and button (`Delete key?` and `[Delete key]`).

## Consistency

- Reuse the existing component, and apply each change to all sibling pages.
- Keep pages simple but not bland, with one strong visual anchor.
- Match the product's existing style. Don't replace a generic SaaS look with serif editorial styling or `//` prefixes.
- Show logos instead of words whenever possible for brands, dependencies, and integrations.
- Use monospace only for literal machine text (code, commands, IDs) and the existing button and badge themes. Dropdown and menu options use the body font.
- Draw charts with straight lines and square marks. Always show isolated points.

## English

- State what something is. Cut `Not just X, but Y`, `It's not X, it's Y`, `No X. Just Y.`, and `Stop X. Start Y.`
- Replace hype verbs and vague adjectives with a concrete verb or a measured result.
- Cut trailing `-ing` clauses that pad a claim (`..., enabling teams to...`).
- Cut stacked fragments (`Fast. Reliable. Scalable.`), fake ranges (`From solo founders to global enterprises`), and rhetorical questions.
- Cut filler adverbs (`easily`, `simply`, `quickly`).
- Don't default to lists of three.
- Avoid em-dash pivots, bold-lead colon lists, and exclamation marks.

## Process

- For a large redesign, draw about 3 structurally different options in the design tool (Paper, Figma, Subframe), then wait for a choice before coding.
- Study Mobbin or an alternative for inspiration and best practices.
- Critique your own screen, then delete more, before showing it.
- When removing UI, delete the props, state, queries, and styles that only it used.
