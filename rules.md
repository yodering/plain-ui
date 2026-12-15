# UI Copy & Writing Rules (Model-Agnostic Drop-In)

Paste this file into `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, Copilot instructions, or any LLM system prompt.

## UI & Microcopy (Content-First)
- Put controls, tables, and data first. Use a single plain heading. Omit uppercase eyebrows/kickers and subtitles that repeat or narrate the heading.
- Omit helper text under toggles, inputs, and buttons unless the action has a non-obvious side effect (billing, data deletion, restart, external visibility).
- If a button needs an explanatory sentence beside it, make the button label clearer and delete the sentence.
- Never leak internal tech stack, prompt briefs, server queues, or database field names into UI strings. Speak in terms of the user's task and objects.
- Show status badges only for abnormal or in-flight states (`Syncing`, `Offline`, `Failed`). Omit perpetual badges (`Active`, `Live`, `Ready`) and pulsing dots on static elements.
- Keep states literal:
  - Empty: `"No <items> yet"` + primary action button.
  - Loading: `"Loading <items>..."`.
  - Error: What failed + how to recover (1-2 sentences, zero apologies or jokes).
  - Confirm dialogs: Name the exact action in both title and primary button (`Delete key?` / `[Delete key]`).
- Placeholders show an example format (`alex@company.com`) or stay empty; never repeat the field label.
- Ban decorative emoji prefixes on headings, buttons, navigation items, and feature bullets.

## English Patterns
- Write direct affirmative sentences. Cut negative-positive restatements (stating what something is not before stating what it is, including `"Not X, but Y"`, `"It's not just X — it's Y"`, `"No X. Just Y."`, `"Stop X. Start Y."`, `"X, not Y"`).
- Replace vague intensifiers and corporate filler with concrete verbs and measurable outcomes.
- Cut trailing `-ing` participle clauses that pad a claim (`"...enabling teams to..."`, `"...ensuring you never..."`).
- Cut dramatic 1-3 word sentence fragments (`"Fast. Reliable. Scalable."`), fake ranges (`"From solo founders to global enterprises"`), and fake Q&A hooks (`"Ready to get started?"`, `"Here's why:"`).
- Cut filler adverbs (`easily`, `simply`, `effortlessly`, `seamlessly`, `quickly`).
- Vary list counts naturally; avoid defaulting to triplets everywhere.
- Keep punctuation plain: minimize em-dash pivots, bold-lead colon lists, and exclamation marks in routine UI.
- Preserve real clarity: keep concise explanations when a user faces an irreversible action, permission change, or billing consequence.
