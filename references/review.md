# Self-Review

Review the rendered screen. Reading the code misses most layout problems. If you can't render it, say so in the report.

## 1. Look Before Linting

Judge the screen before you read the linter output, so its list doesn't decide what you notice.

1. **Purpose.** What does this screen help someone do? If the answer takes more than one sentence, the screen does too much.
2. **Five seconds.** Shrink it or blur it. The first thing you see should be the most important.
3. **Swap.** Put a competitor's name on it. Whatever still fits is generic.
4. **Remove.** Take out one element at a time. Leave out each one nobody would miss.

## 2. Use It

- Finish the main task with a mouse, then with only the keyboard.
- Make it fail, then recover.
- Check the empty, loading, error, and no-permission states.
- Check 390px, 1440px, 200% zoom, and dark mode if the product has it.

## 3. Feed It Bad Data

| Field | Try |
| :--- | :--- |
| Name | One letter, `Aleksandra Wiśniewska-Kowalczyk`, `王秀英`, missing |
| Email or ID | 60 characters without a space |
| Count | 0, 1, 1,284, 1,000,000 |
| Money | Negative, and eight digits |
| Label | German, which runs longer |
| List | No items, one item, a thousand |
| Date | Just now, three years ago, in the future |
| Image | Missing, and very wide |

Wrap the text or let the container grow. Truncate only when the full value is one step away.

## 4. Lint and Fix

Run the linter, then fix in this order:

1. The task can't be finished, or data can be lost.
2. A claim is false or a needed warning is missing.
3. The structure is wrong for the task.
4. The text is unclear.
5. Color, type, and spacing.

A new color can't fix a page with the wrong structure. Stop when what remains is preference. A screen with nothing wrong is a valid result.

## 5. Report

For each problem: where it is, what it does to the user, and the fix. Lead with the change that matters most. List what you tested and what you didn't.

When asked only for a review, don't edit files.
