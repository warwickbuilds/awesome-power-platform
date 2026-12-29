---
title: User-Defined Types in Power Fx
---

# User-Defined Types in Power Fx

You can name the shape of a record or table once, then use it in your own functions and when reading JSON. This has been [generally available since May 2026](https://www.microsoft.com/en-us/power-platform/blog/power-apps/power-fx-user-defined-types-generally-available/).

Define types and functions in the app's **Formulas** property:

```powerfx
Book := Type({Title: Text, Author: Text, Pages: Number, Published: Date});
Books := Type([Book]);

ShortBooks(): Books = Filter(Library, Pages < 200);
```

Then turn JSON into a typed record:

```powerfx
Set(varBook, ParseJSON(varJsonText, Book))
```

- `ParseJSON` gives an error if a value doesn't match, such as a date that isn't in `YYYY-MM-DD` form.
- Use `RecordOf(Books)` to get the record type from a table type.
- New apps have this turned on. For an older app, look under **Settings** > **Updates** > **New** > **User-defined types**.
