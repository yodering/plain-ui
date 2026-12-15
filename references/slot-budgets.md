# Slot Budgets

Default limits for UI and web text. Exceed a limit only when omitting the text would cause data loss, billing surprises, or genuine ambiguity.

## App UI Slots

| Slot | Target | Default Behavior |
| :--- | :--- | :--- |
| Eyebrow / kicker above heading | **0 words** | Omit unless displaying dynamic data (timestamp, parent path, ID). |
| Page heading (`h1`) | **1–3 words** | Plain noun (`Billing`, `API Keys`, `Subtitles`). |
| Page subtitle under `h1` | **0 words** | Omit. Add 1 line only for a non-obvious scope or constraint. |
| Card / section heading (`h2`/`h3`) | **1–4 words** | Plain noun or short verb phrase. |
| Card description | **0 words** | Omit when the controls or data inside make the card self-evident. |
| Toggle / checkbox label | **1–4 words** | Name the state or outcome (`Auto-generate captions`). |
| Toggle / checkbox helper text | **0 words** | Add 1 short clause only for side effects (`Requires app restart`, `Visible to everyone in workspace`). |
| Button label | **1–3 words** | Verb + object (`Save changes`, `Delete key`, `Export CSV`). Never an instruction (`Select items to import`). |
| Form placeholder | **0–3 words** | Concrete format example (`sk_live_...`, `alex@example.com`) or empty. |
| Empty state | **1 line + CTA** | `"No webhooks configured"` + `[Add webhook]`. |
| Loading state | **2–4 words** | `"Loading logs..."` or `"Saving..."`. |
| Error message | **1–2 sentences** | What failed + next action. |
| Status badge | **0 by default** | Render only for non-default or in-flight states (`Offline`, `Syncing`, `Past due`). |

## Marketing & Landing Slots

| Slot | Target | Default Behavior |
| :--- | :--- | :--- |
| Hero eyebrow / pill badge | **0 words** | Omit unless linking to a real release note or version (`v2.4`). |
| Hero headline (`h1`) | **4–10 words** | Concrete capability or outcome. |
| Hero subheadline | **10–22 words** | One direct sentence explaining how it works or who uses it. |
| Section heading | **2–6 words** | Direct statement. No eyebrow above it. |
| Feature item | **Title (2–4 words) + 1 sentence** | One specific behavior per item. |
| Primary CTA | **2–3 words** | Concrete action (`Start free trial`, `Download for Mac`, `Read docs`). |
