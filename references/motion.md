# Motion

## Should It Move?

| How often it happens | Motion |
| :--- | :--- |
| Constantly, or from a keyboard shortcut | None |
| Many times a day (hover, moving through a list) | None, or a fast color change |
| Occasionally (dialog, drawer, toast) | Short transition |
| Once (finishing setup) | More room, if it fits the product |

Then name its job: confirm a press, show where something came from, explain a state change, or avoid a sudden jump. Without a job, skip it.

## Values

Use the project's motion tokens when it has them.

| Element | Duration |
| :--- | :--- |
| Button press | 100 to 160ms |
| Tooltip, small popover | 125 to 200ms |
| Menu, select | 150 to 250ms |
| Dialog, drawer | 200 to 500ms |

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);     /* entering and leaving */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1); /* moving across the screen */
```

- Leaving is faster than entering.
- Use `ease` for color and `linear` for constant progress. `ease-in` starts slowly, so the interface feels late.
- Enter from `scale(0.95)` with `opacity: 0`. Nothing starts from `scale(0)`.
- Menus and popovers grow from their trigger. Dialogs stay centered.
- A pressed button may use `scale(0.97)`.
- Animate `transform` and `opacity`. An accordion may animate height.

## Interruption

- Change state on the click. The animation follows it.
- Use CSS transitions for anything the user can reverse, because they continue from the current position. Keyframes restart.
- Use a spring for drags, so the release keeps the finger's speed.
- Remove `isAnimating` guards. They make clicks disappear.
- Set `pointer-events: none` on an overlay as soon as it starts closing.

## Reduced Motion and Touch

```css
@media (prefers-reduced-motion: reduce) {
  .panel { transition: opacity 150ms ease; transform: none; }
}
@media (hover: hover) and (pointer: fine) {
  .row:hover { background: var(--muted); }
}
```

## Check

1. Close it halfway through opening. It turns around from where it is.
2. Toggle it five times fast. It ends in the last state chosen.
3. Play it at a quarter speed and look for jumps.
4. Turn on reduced motion.
5. Try gestures on a real phone.
