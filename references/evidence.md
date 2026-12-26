# Evidence

What has been measured, what that means for the rules, and what the rules leave alone. Checked December 2026.

A pattern is a default nobody chose. It does not prove a model wrote something, so never use this skill to accuse a person.

## Findings behind the rules

| Finding | Source | Used for |
| :--- | :--- | :--- |
| `Y rather than X` appears in 14.7% of model replies and 3.2% of human ones. Lists of three run about 3 times the human rate. | [Mnemosyne, 7 models, 2026](https://mnemosyneresearch.com/findings/what-gives-away-ai-writing) (not peer reviewed) | `contrast-frame`, lists |
| `rather than` rose about 7 times in NLP papers from 2019 to 2026. | [arXiv 2610.10092](https://arxiv.org/html/2610.10092) | `contrast-frame` |
| `matters because` runs 132 to 357 times the human rate in two current models. `less like X, more like Y` runs 105 times in one. | [Graphite, 90,000 articles, 2026](https://graphite.io/research/ai-tells) | Importance claims, contrast |
| 65% of tells are unique to one model family. | Graphite | Reviewing this file for each new model |
| Of 72 landing pages from AI builders, 61 used a stock icon set and 61 a template layout. For 20 known SaaS sites the counts were 1 and 3. | [Landing Page Gods, 2026](https://dev.to/landingpagegods/why-do-ai-generated-websites-all-look-the-same-we-graded-72-2026-300c) (a vendor's own grader) | Default looks, decorative icons |
| With no style direction, Opus 5.5 put 14 of 14 marketing pages on warm off-white. Opus 5.6 put 0 of 14 there and opened all 14 on a colored ground. | [avoid-ai-design, 2026](https://github.com/funboy322/avoid-ai-design/blob/main/docs/model-defaults.md) | "Don't escape one default by picking another" |

## Our measurements

Rates per 100,000 words. Human text is 12,399 Hacker News comments from 2019 to 2022. The pull requests are two days each from the [load-bearing corpus](https://github.com/louisabraham/load-bearing), which mixes human and AI authors. The samples are 12 Opus 5.6 outputs with no rules, 4,224 words, so treat that column as a hint.

| Pattern | Human | PRs, Jan 2025 | PRs, Dec 2026 | Samples |
| :--- | ---: | ---: | ---: | ---: |
| `carry`, `carries` | 5.2 | 0 | 35.2 | 0 |
| `refuse`, `refuses` | 3.2 | 0 | 22.0 | 0 |
| `sits` | 1.0 | 0 | 9.3 | 0 |
| `not affected`, `nothing to set up` | 0.2 | 0 | 4.9 | 47 |
| Line starting with a clause (`Where you get them`) | 0.6 | 1.4 | 1.6 | 237 |
| `enhance` | 1.4 | 42.0 | 1.2 | 0 |
| `streamline` | 0.9 | 9.2 | 0.4 | 0 |
| `crucial` | 1.2 | 0 | 0 | 0 |

Hype words are fading and plain verbs that treat software as a person are replacing them.

## Rule experiments

Opus 5.6, one run per brief, so read these as direction and not as precise effects.

| Change | Result |
| :--- | :--- |
| No rules, then these rules | Visible words on the ten UI briefs fell by more than half. The no-rules bike shop page invented a customer quote. The rules page had none. |
| Listing the known default looks and saying to avoid them | 9 of 10 pages came out green or teal, against 0 of 10 before the list. Removed. |
| Taking one accent from the subject, used only for actions and state | 6 of 10 green or teal. Landing pages varied and app screens mostly did not. A real brand color is still the only full fix. |
| `Placeholders show an example` | Search fields showed names like `Denise Okafor`, which look typed in. Now `Search customers`. |
| Access and Motion sections, structure and real-data rules, on 4 briefs | Word counts stayed level (296 and 290). Linter findings went from 2 to 0. Form controls gained visible outlines, and sample data included long names. |

Naming a default to avoid can create the next one. Prefer a rule that says what to do.

## Left alone on purpose

These are popular advice, but measured poorly in the Mnemosyne study or occur often in human text:

- Transitions such as `Moreover` and `Furthermore`, and `It's worth noting`. Humans used them more than models did.
- `It's not X, it's Y` as proof of AI. Humans used it more in forum replies. It stays banned here because it is weak copy.
- A single em dash. Current models range from far below the human rate to well above it.
- One use of `rather than`. The linter reports three or more in a short file.
- Passive voice and adverbs in general. Fix them when they hide who acts or add nothing.

## Left out of the borrowed references

Checked December 2026. These are in the projects credited in the README and conflict with a rule here.

| Advice | Source | Kept instead |
| :--- | :--- | :--- |
| Limit text to 60 to 75 characters a line | UI UX Pro Max, Impeccable, Anthropic | Text uses the page container |
| Helper text under complex inputs | UI UX Pro Max | Errors only, with detail in a tooltip |
| At least eight sections on a landing page | taste-skill | Sections stop when the questions do |
| Fixed fonts, radii, and palettes | no-slop-ui, UI UX Pro Max | Values come from the brand or the subject |
| Dealt or random themes | Hallmark, taste-skill | A direction chosen from references |
| A scored critique with two reviewing agents | Impeccable | One ordered pass |
| Staggered entrances and one scroll reveal | Emil Kowalski, Hallmark | Motion responds to an action |

## Updating

1. Generate samples from the current model:
   ```bash
   node evals/run.mjs /tmp/plain-ui base=- rules=rules.md
   ```
2. Read the `base` samples for new habits and the `rules` samples for what got through or got worse.
3. Before adding a word or phrase, check how often people write it. Drop it if ordinary human text uses it as much.
4. Compare rule changes on the `holdout` briefs, and don't tune rules against them.
