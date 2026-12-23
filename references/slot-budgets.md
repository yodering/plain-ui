# Slot Budgets

Default limits for UI and web text. Exceed a limit only when omitting the text would cause data loss, billing surprises, or genuine ambiguity.

## App UI Slots

| Slot | Target | Default Behavior |
| :--- | :--- | :--- |
| Eyebrow / kicker above heading | **0 words** | Omit. |
| Page heading (`h1`) | **1–3 words** | Plain noun (`Billing`, `API Keys`, `Subtitles`). |
| Page subtitle under `h1` | **0 words** | Omit. |
| Card / section heading (`h2`/`h3`) | **1–4 words** | Plain noun. Never a clause (`Where you get them`). |
| Card description | **0 words** | Omit when the controls or data inside make the card self-evident. |
| Toggle / checkbox label | **1–4 words** | Name the state or outcome (`Auto-generate captions`). Go longer to state a consequence (`Make projects public to anyone with the link`). |
| Text under an input or toggle | **0 words** | Errors only. Secondary detail goes in a tooltip. |
| Tooltip | **1 sentence** | Helpful detail the user can act without. |
| Button label | **1–3 words** | Verb + object (`Save changes`, `Delete key`, `Export CSV`). Never an instruction (`Select items to import`). |
| Form placeholder | **0–3 words** | Format example (`sk_live_...`, `name@example.com`) or empty. Search fields say what they search (`Search customers`). A sample name looks like a typed value. |
| Empty state | **1 line + CTA** | `"No webhooks yet"` + `[Add webhook]`. Hide the section if the user can't add the data. |
| Loading state | **0–2 words** | One skeleton in the shape of the final layout. `Saving...` inside a button. |
| Error message | **1–2 sentences** | What failed + next action. |
| Status badge | **0 by default** | Render only for non-default or in-flight states (`Offline`, `Syncing`, `Past due`). |

## Marketing & Landing Slots

| Slot | Target | Default Behavior |
| :--- | :--- | :--- |
| Hero eyebrow / pill badge | **0 words** | Omit. |
| Hero headline (`h1`) | **4–10 words** | Concrete capability or outcome. |
| Hero subheadline | **10–22 words** | One direct sentence explaining how it works or who uses it. |
| Section heading | **2–6 words** | Direct statement. No eyebrow above it. |
| Feature item | **Title (2–4 words) + 1 sentence** | One specific behavior per item. |
| Primary CTA | **2–3 words** | Concrete action (`Start free trial`, `Download for Mac`, `Read docs`). |
