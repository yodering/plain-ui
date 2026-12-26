# Choosing Components

Find the row that matches the situation. Use the project's own component for it first, then the library the project already installs. Build one by hand only when neither has it, because dialogs, menus, and comboboxes need focus and keyboard handling that is easy to miss.

## Input

| The user needs to | Use |
| :--- | :--- |
| Turn one setting on or off, applied at once | Switch |
| Agree to something saved with a form | Checkbox |
| Pick one of 2 to 5 short options | Radio group or segmented control |
| Pick one of 6 or more | Select |
| Pick from a list too long to scan | Combobox with search |
| Pick a date they already know (a birthday) | Text input |
| Pick a date relative to today or a range | Date picker |
| Narrow a list | Filters above the list, kept in the URL |

## Showing Things

| Situation | Use |
| :--- | :--- |
| Items compared on the same fields | Table |
| Items opened one at a time | List with full-row links |
| Items recognized by picture | Grid of images |
| One item's details while keeping the list | Side panel on wide screens, a page on phones |
| Values that change over time | Line chart |
| Amounts compared across groups | Bar chart |
| Two or three numbers | Text |

## Interrupting

| Situation | Use |
| :--- | :--- |
| A reversible action finished | Update the item in place. Add a toast with `Undo` if the result is off screen. |
| An action can't be undone | Confirm dialog that names the item |
| A short task needs the page behind it | Dialog |
| A task has several steps or its own URL | Page |
| Something failed in one field | Text under that field |
| Something failed for the whole page | Message at the top of the content, kept until it is fixed |

## Waiting

| Wait | Show |
| :--- | :--- |
| Under a second | Nothing, or the result at once with a rollback on failure |
| Content loading into a known layout | One skeleton in the shape of that layout |
| A button's own request | The button's label changes to `Saving...` at the same width |
| Long work with known progress | Progress bar with the amount done |
| Long work with unknown progress | The current step, taken from a real event |

## AI and Agents

| Situation | Use |
| :--- | :--- |
| A reply is on its way | One line of status. Say `Searching the web` only while a search is running. |
| A tool ran | One folded row with what it did in plain words. Raw input and output open on click. |
| One action needs approval | An inline card in the thread with the exact action, its target, and two buttons. Keep the decision visible afterward. |
| Many actions need approval | One queue, riskiest first |
| An answer uses sources | Citations beside the sentences they support |
| Several agents are running | A list with task, state, and elapsed time. Open one for its steps. |
| The agent changed something | What changed, with `Undo` |
| A reply fails partway | Keep the partial text and add `Retry` |

Connect every status, timer, and cost to real state. Leave a value out when the app doesn't have it.
