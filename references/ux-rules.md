# UX Rules

Detail behind the Access and Behavior rules, most serious first.

## Keyboard and Screen Readers

- Tab order follows visual order, and sticky bars never cover the focused control.
- A dialog takes focus when it opens, keeps Tab inside, closes on Escape, and returns focus to what opened it.
- Headings go down one level at a time.
- Hide decorative icons with `aria-hidden`.
- Announce results that appear without focus moving, such as a toast, with `aria-live="polite"`. A toast never takes focus.
- Dragging has a button or keyboard alternative.
- After a route change, focus moves to the new page's content.

## Touch

- Targets are 44px with 8px between them. Extend the hit area of a small icon with padding.
- On the web, 24px is the WCAG 2.2 AA minimum for dense desktop controls.
- Row actions that appear on hover also appear on touch and on keyboard focus.
- Inputs use at least 16px text, so iOS doesn't zoom in.
- Leave system gestures alone, including swipe back and pinch.

## Forms

- Connect each label with `for`, and each error with `aria-describedby`.
- Check a field after the user leaves it. Once it shows an error, check on every change and clear the error as soon as it is fixed.
- After a failed submit, focus the first invalid field. In a long form, put a linked list of errors at the top.
- Accept spaces, dashes, and either letter case, then clean the value up yourself.
- Never ask twice for something already given.
- Warn before leaving with unsaved changes, and only when there are some.
- Mark optional fields when most are required, and required ones when most are optional.

## Navigation

- Back restores scroll position, filters, and typed text.
- The current location is marked in the navigation.
- Navigation stays in the same place on every page.
- A bottom bar has at most 5 labeled items.

## Loading

- Respond to a press within 100ms.
- Set width and height, or `aspect-ratio`, on images and embeds.
- Virtualize long lists.
- A timeout says so and offers `Retry`.

## Numbers and Dates

- Format with `Intl`, including plurals (`1 member`).
- Use an absolute date after about a week.
- Use `tabular-nums` where numbers change or line up.

## Charts

- Label lines directly when there are few of them.
- Tell series apart by more than color, and avoid pairing red with green.
- Show exact values on hover, focus, and tap.
