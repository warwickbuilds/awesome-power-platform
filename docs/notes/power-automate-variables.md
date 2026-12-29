---
title: When to Avoid Variables in Power Automate
---

# When to Avoid Variables in Power Automate

A data operation such as Compose or Parse JSON can often do the job of a variable in a cloud flow, with fewer actions.

| Use | When |
|---|---|
| **Compose or Parse JSON** | The value is worked out once and then only read |
| **A variable** | The value changes inside a loop, or in several places |

- Variables can [only be initialized at the top level](https://learn.microsoft.com/en-us/power-automate/create-variable-store-values), not inside a scope, condition or loop. Data operations can go anywhere.
- Set variable can't refer to the variable it is setting, so changing a value based on itself takes an extra Compose.
- A data operation can't read its own value from the previous pass of a loop. Use a variable there, and keep the loop sequential.
- If a value may be set in different branches, [coalesce](power-automate-coalesce.md) can pick the one that ran. Once that expression gets hard to read, go back to a variable.

From [Agnius Bartninkas' LinkedIn post](https://www.linkedin.com/posts/agnius-bartninkas_variables-in-power-automate-cloud-flows-are-share-7376501928970678273-FtWQ/).
