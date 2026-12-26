# Page Structure

Pick the structure from what the user does on the page. Settle it before color or type, since restyling can't fix the wrong structure.

## Start With Three Answers

1. What does the user decide or do here?
2. What must they see to do it?
3. What do they do most often, and what is rare?

The answer to 2 is the dominant element. Frequent actions sit next to it. Rare ones go in a menu.

## Structures

| The user | Structure |
| :--- | :--- |
| Compares many records | Table across the full container, filters above it |
| Works through a queue | List on the left, selected item on the right |
| Watches something and reacts | Problems first, then the current state, then history |
| Studies one record | Title and main action, then the content, with secondary facts in a side column |
| Changes settings | One column of groups, each control beside its label |
| Creates something | One column in the order the user thinks about it, optional fields folded |
| Makes or edits a document | Canvas across the page, tools at its edge |

## Dashboards

- Open with what needs attention today. If nothing does, open with the trend the user came to check.
- Write the question each chart answers, such as `Are refunds going up?`. Cut any chart without one.
- Give a number something to compare it with: a target, the previous period, or a limit. Without one, cut it.
- One large number with its trend does more than a row of four equal tiles.
- Give a chart axes, units, and a time range, and make totals match after filtering.
- Name navigation after the user's work (`Orders`, `Refunds`) and leave out sections with nothing in them.
- Link each number to the records behind it.

## Grouping

- Separate groups with space first, then a heading. Use a border only when a group has its own scope or action.
- Put more space above a heading than below it.
- Take gaps from one scale: 4, 8, 12, 16, 24, 32, 48.
- Give items equal size only when they are equally important.
- Align numbers right with `tabular-nums` and text left.

## Phones

- Put the main content and main action first, and fold the rest.
- Turn a wide table into a list of the two or three fields people scan for. Scroll sideways only when columns must be compared.
- Use `min-h-dvh`, and pad fixed bars for the safe area.
- Let IDs, URLs, and emails wrap with `overflow-wrap: anywhere`.
