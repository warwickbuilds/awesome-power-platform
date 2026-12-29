---
title: Handle Nulls with coalesce in Power Automate
---

# Handle Nulls with coalesce in Power Automate

`coalesce()` returns the first value that isn't null, so it can replace a condition that only checks whether something is there.

```text
coalesce(triggerBody()?['Manager'], 'No manager')
```

- **Put a safe default last.** If every value is null, the result is null.
- **Use `?` when you read a property.** `body('Get_item')?['Manager']` gives null when the property is missing, instead of an error.
- **Empty isn't null.** Empty strings, arrays and objects [count as values](https://learn.microsoft.com/en-us/azure/logic-apps/workflow-definition-language-functions-reference). Use `empty()` to catch those.
- **Guard `first()`.** It fails on null, so give it an empty array instead: `first(coalesce(body('List_rows')?['value'], createArray()))`.
- **Join two branches without a variable.** After a condition, `coalesce(outputs('Compose_yes'), outputs('Compose_no'))` picks the branch that ran.

From [David Wyatt's post on coalesce](https://dev.to/wyattdave/power-automate-why-you-should-love-coalesce-3bl2), which has more examples.
