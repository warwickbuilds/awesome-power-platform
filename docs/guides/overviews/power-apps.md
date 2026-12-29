---
title: Power Apps Overview
description: A practitioner's overview of Microsoft Power Apps.
sidebar_position: 2
---

# Power Apps Overview

## Canvas Apps vs Model-Driven Apps

| | Canvas Apps | Model-Driven Apps |
|---|---|---|
| **Design** | Pixel-level control | Component-based, driven by data |
| **Data source** | Any connector | Dataverse only |
| **Best for** | Task-specific tools, custom UX | Complex data-centric apps |
| **Mobile** | Responsive (manual) | Responsive (automatic) |

## Practitioner Notes

- Avoid loading large tables into collections. Use [delegable functions](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview) so the data source does the filtering
- Use **named formulas** (introduced 2023) to replace global variables where possible - cleaner and more performant
- Component libraries allow reuse across apps but have limitations with output properties - test carefully
- App checker warnings are worth fixing - many are genuine performance issues, not just style

## Formula Tips

- `Filter()`, `LookUp()` and `Search()` can all be delegated to Dataverse, but [`Search()` only on text columns](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service)
- `Concurrent()` runs formulas in parallel - use on `OnStart` to reduce load time
- Keep `OnStart` lean - move logic to screen `OnVisible` where possible

## Common Gotchas

- Choose the app's layout (tablet, phone or responsive) before you start, not after building
- A query that can't be delegated only reads the first 500 records. You can [raise that to 10,000](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview), but that hides the problem rather than fixing it. For large SharePoint lists, index the columns you filter on
- Use **connection references** for connections and **environment variables** for other settings that change between environments. They are [separate solution components](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/understand-benefits-solution-aware-flows)
