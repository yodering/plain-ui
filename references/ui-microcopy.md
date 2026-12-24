# UI Microcopy Rewrites

Grounded in Carroll & Rosson's *Paradox of the Active User* (users act before reading), Chandler & Sweller's *Redundancy Effect* (duplicate text slows comprehension), and Krug's *Omit Needless Words*.

## 1. The 3-Layer Title Stack

Users scan for the control they came to change. Drop the kicker and the explanatory deck.

**Before:**
```text
CONFIGURATION
Notification Preferences
Manage how and when you receive alerts across email, push, and Slack.
```

**After:**
```text
Notifications
```

## 2. Settings & Toggle Over-Explanation

Let the label and switch carry the meaning.

**Before:**
* **Dark Mode**
  *Enable this switch if you prefer a darker color scheme, which can help reduce eye strain in low-light environments.* `[Toggle]`

**After:**
* **Dark mode** `[Toggle]`

**When the setting has a consequence, put it in the label:**
* Before: **Public profile** `[Toggle]` *Anyone with your link can view your projects.*
* After: **Make projects public to anyone with the link** `[Toggle]`

## 3. Button-Hint Redundancy

If a button requires a sentence next to it, the button label is too vague.

**Before:**
* `[Add a reference]` *"Add a reference to something whose value you know, then type its value."*
* Disabled button: `[Select items to import]`

**After:**
* `[Add known value]`
* Disabled button: `[Import]` (with checkboxes directly above it)

## 4. Context Leakage

Keep architecture, prompt briefs, server queues, and schema fields out of user-facing strings.

| Leaky Copy | Plain Copy |
| :--- | :--- |
| `100% Client-Side WebAssembly Processing` | *(delete, or `"Files stay on your device"` only where privacy is a real user concern)* |
| `Save 3 contacts as known people` | `Save 3 contacts` |
| `Your upload is in the queue` | `Uploading...` |
| `Built with Next.js & Tailwind` | *(delete from app chrome)* |
| `Real services, no mocks` | *(delete)* |

## 5. Fake Telemetry & Perpetual Badges

Badges signal exceptions or in-flight work.

**Before:**
* `● ACTIVE` (pulsing green dot on a normal logged-in profile)
* `SYSTEM READY` / `LIVE` / `SYNCED` on static views

**After:**
* No badge when normal.
* `Syncing (3 left)` while uploading; `Offline` when disconnected; `Payment failed` when broken.

## 6. Empty, Loading, Error, and Confirm States

| State | Before | After |
| :--- | :--- | :--- |
| **Empty** | `Your workspace is a blank canvas! Ready to bring your ideas to life?` | `No projects yet` + `[New project]` |
| **Loading** | `Brewing your fresh analytics dashboard...` | *(one skeleton in the shape of the final layout)* |
| **Error** | `Oops! Something went a little sideways on our end. Don't worry, please try again!` | `Couldn't save changes. Check your connection and try again.` |
| **Confirm** | `Are you sure you want to proceed with this action?` `[Cancel] [Confirm]` | `Delete "Production" API key?` / `Active requests using this key will fail.` `[Cancel] [Delete key]` |
| **Login** | `YOUR SPACE — Thoughtful practice. Your pace. Your progress. Sign in to pick up where you left off.` | `Sign in` |

## 7. Separators and Numbering

Joined metadata hides which facts matter. Keep the ones the user acts on and give each its own place.

| Before | After |
| :--- | :--- |
| `Invoice #1042 · Paid · Mar 3 · $240` | Table columns: `Invoice`, `Date`, `Amount`. Badge only when `Overdue`. |
| `Admin \| Joined 2 years ago` | `Admin` |
| `01 Connect` / `02 Configure` / `03 Deploy` | An ordered list: `1. Connect` / `2. Configure` / `3. Deploy` |
