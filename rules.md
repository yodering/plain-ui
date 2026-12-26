# Interface and Writing Rules

Paste this file into `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, Copilot instructions, or any system prompt.

## Text

- Delete all text the user can act without. Don't over-explain, especially with sublabels.
- Use words customers understand, with one term per concept on every surface. Keep codebase details, tech stack, prompt briefs, and field names out of the UI.
- Put helpful but secondary explanations in tooltips. Keep them off the page as sublabels or walls of text. Never hide something the user must know in a tooltip.
- Show each fact once per page.
- Give each input one label. Add a line below it only to show an error. Placeholders show a format (`name@company.com`) or stay empty. A search field says what it searches (`Search customers`).
- Write plain, literal copy. No slogans, puns, metaphors, cute headings, or "X, not Y" phrasing.
- Headings are nouns that name the thing: `Channels`, `Quiet hours`, `Sales`. Never a clause like `Where you get them`.
- Cut reassurance about things that don't change (`Your inbox is not affected`, `There is nothing to set up`).
- State only facts you were given. Don't invent metrics, customers, testimonials, or guarantees.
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
- No glows, gradients, pulsing dots, emoji prefixes, or decorative icons, including icons in tinted squares and arrows after link text.
- Never use `IconSparkles`. Pick an icon that matches the meaning.
- Hide a section that doesn't apply. Show an empty state with a CTA only when the user can add the missing data.

## Layout

- Choose the structure from the task: a table to compare, a list to work through, one column to fill in.
- Use proximity: related items sit close together, and larger gaps between groups give the page visual breaks.
- Put each control next to the thing it changes.
- Fit real data: long names, missing values, zero, one, and thousands of items.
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
- Check a field after the user leaves it. After a failed submit, keep everything they typed.
- Keep a form's submit button enabled until the request is in flight.

## Access

- Use `button` for actions and `a` for links. Everything works from the keyboard, with a visible focus ring.
- Give icon-only buttons an `aria-label` and meaningful images `alt` text.
- Text contrast is at least 4.5:1, or 3:1 for large text and control outlines. Never show meaning by color alone.
- Touch targets are at least 44px on phones. Nothing is reachable only by hover.
- Never block zoom or paste. Set each input's `type` and `autocomplete`.

## Motion

- Motion responds to an action. No scroll reveals, hover lifts, or count-up numbers.
- Don't animate keyboard shortcuts or anything people do constantly.
- Move and resize with `transform`, and fade with `opacity`. Use `ease-out` and stay under 300ms. Dialogs and drawers may take up to 500ms.
- The user can reverse an animation halfway, and never waits for one.
- With reduced motion on, fade or don't animate.

## Consistency

- Reuse the existing component, and apply each change to all sibling pages.
- Keep pages simple but not bland, with one strong visual anchor. The anchor is content: a chart, a table, a photo, or the product itself. A block of color is not an anchor.
- Take color, type, and shape from the product's brand or existing code. With neither, ask. If you can't ask, take one accent from something physical in this subject (its packaging, signage, tools, or materials) and use it only for actions and state.
- Style a headline as one piece. No accented, italic, or highlighted word.
- Show logos instead of words whenever possible for brands, dependencies, and integrations.
- Use monospace only for literal machine text (code, commands, IDs) and the existing button and badge themes. Dropdown and menu options use the body font.
- Draw charts with straight lines and square marks. Always show isolated points.

## English

- State what something is or does. Drop the option you rejected: no `Not just X, but Y`, `It's not X, it's Y`, `X rather than Y`, or `less X, more Y`.
- Software has no thoughts or posture. It doesn't know, refuse, sit, carry, or say. Write what happens: `returns an error`, `is stored in`, `includes`.
- Use `is` and `has`. Replace hype and vague adjectives with a number or a fact, or cut them.
- Don't announce importance (`This matters because`). Give the fact.
- Don't set up a reveal (`Deleting code is easy. Knowing which branch is the hard part.`). Say the second part.
- Cut trailing `-ing` clauses that pad a claim (`..., enabling teams to...`).
- Cut stacked fragments, fake ranges (`From solo founders to global enterprises`), rhetorical questions, and filler adverbs.
- List as many items as there are. Don't round to three.
- Avoid em-dash pivots, bold-lead colon lists, and exclamation marks.
- Vary sentence length. Don't chop everything into short sentences to avoid these patterns.

## Process

- For a large redesign, draw about 3 structurally different options in the design tool (Paper, Figma, Subframe), then wait for a choice before coding.
- Study Mobbin or an alternative for inspiration and best practices.
- Open the rendered screen, do its main task, and delete more before showing it.
- When cutting, keep links, actions, input labels, `alt` and `aria-label` text, and anything tied to real state.
- When removing UI, delete the props, state, queries, and styles that only it used.
