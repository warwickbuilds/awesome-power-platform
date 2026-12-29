---
title: Built-in Confirm Dialog in Canvas Apps
---

# Built-in Confirm Dialog in Canvas Apps

Canvas apps can now use the `Confirm()` function, so you don't need to build a popup to check before deleting something.

```powerfx
If(
    Confirm(
        "Delete this record?",
        {Title: "Delete record", ConfirmButton: "Delete", CancelButton: "Keep"}
    ),
    Remove(Orders, Gallery1.Selected)
)
```

- It returns true if the person confirms. In a canvas app, closing the dialog returns blank.
- Turn on modern controls to get the Fluent dialog. Otherwise people see the browser's own dialog.
- There are always two buttons. For a third choice, you still need your own screen or popup.

See the [Confirm function reference](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-confirm), or [watch Reza Dorrani's video](https://www.youtube.com/watch?v=T9C8LYiYlvg).
