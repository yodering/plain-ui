# English Patterns to Rewrite

Rewrite these recurring LLM constructions into direct, concrete prose.

## 1. Negative-Positive Restatements

Stating what something is not before stating what it is wastes words and reads like a template. State the affirmative claim directly.

| Pattern | Before | After |
| :--- | :--- | :--- |
| `Not just X, but Y` | `Not just a note app, but a second brain.` | `Link notes, tasks, and PDFs in one workspace.` |
| `It's not X — it's Y` | `It's not a dashboard — it's your command center.` | `Monitor deployments and logs from one screen.` |
| `This isn't X. It's Y.` | `This isn't another tracker. It's a workflow.` | `Track bugs from report to release.` |
| `No X. Just Y.` | `No clutter. Just focus.` | `Keyboard-first issue tracking.` |
| `Stop X. Start Y.` | `Stop wasting hours on spreadsheets. Start shipping.` | `Generate monthly forecasts from Stripe in 30 seconds.` |
| `X, not Y` | `Built for speed, not bloat.` | `Loads in under 50ms.` |

## 2. Trailing Participle Padding (`-ing` Clauses)

Models frequently bolt a vague `-ing` clause onto the end of a sentence to sound thorough. Cut the clause or merge the concrete fact.

* **Before:** `Syncs with GitHub automatically, enabling teams to collaborate seamlessly across time zones.`
* **After:** `Syncs pull requests and issue status with GitHub automatically.`

* **Before:** `Runs every test in parallel, ensuring you never miss a regression.`
* **After:** `Runs tests in parallel across 8 workers.`

## 3. Dramatic Short Fragments

Stacked 1-3 word sentences add false punchiness without carrying facts.

* **Before:** `Fast. Reliable. Built for scale. Simple as that.`
* **After:** `Handles 10,000 requests per second with 99.99% uptime.`

## 4. Fake Ranges & Rhetorical Hooks

* **False range:** `From solo founders to Fortune 500 enterprises` → `Used by teams of 2 to 500.` (or omit)
* **Rhetorical Q&A:** `Ready to get started?` / `Looking for a better way?` / `Here's why that matters:` → delete the question and state the point or action directly.
* **Throat-clearing:** `In today's fast-paced digital world...` / `With Acme, you can...` → start with the verb or product fact.

## 5. Empty Intensifiers & Filler Adverbs

Swap abstract hype verbs for literal verbs that describe what the software executes.

* **Hype verbs:** *supercharge, elevate, unlock, unleash, empower, revolutionize, reimagine, transform, leverage, harness, streamline*
* **Filler adverbs:** *seamlessly, effortlessly, easily, simply, quickly, instantly, quietly, deeply*
* **Vague adjectives/nouns:** *cutting-edge, next-generation, intuitive, robust, holistic, game-changer, tapestry, landscape, journey, ecosystem, command center*

**Before:** `Supercharge your workflow and effortlessly unlock seamless insights.`
**After:** `Query production logs with SQL and export results to CSV.`

## 6. Punctuation & List Crutches

* **Em-dash pivots (`—`):** Replace dramatic mid-sentence em-dash pauses with a period or comma.
* **Bold-lead colon bullets:** Vary prose or use plain list items (`**Fast:** Runs locally` repeated 6 times reads like generated output).
* **Rule of three:** Lists can have 2, 4, or 5 items. Single strong adjectives beat triplets (`fast, reliable, and scalable`).
* **Exclamation marks:** Keep them out of settings, errors, and routine confirmations.
