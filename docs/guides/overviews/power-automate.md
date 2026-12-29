---
title: Power Automate Overview
description: A practitioner's overview of Microsoft Power Automate.
sidebar_position: 3
---

# Power Automate Overview

## Flow Types

| Type | Description |
|---|---|
| **Automated cloud flow** | Triggered by an event (e.g. new email, row created) |
| **Instant cloud flow** | Triggered manually or from Power Apps |
| **Scheduled cloud flow** | Runs on a schedule (cron-style) |
| **Desktop flow** | RPA - automates legacy desktop/web UI |
| **Business process flow** | Stage-gated business process guidance |

## Practitioner Notes

- Use **scopes** to group related actions - makes error handling and readability much better
- Set `Configure run after` on every critical action - the default ("succeeded only") hides failures silently
- Avoid `Apply to each` nesting beyond 2 levels - performance degrades significantly; restructure with `Select` + `Filter array`
- Use **solution-aware flows** from the start if you ever need to move between environments
- Runs are [kept for 30 days](https://learn.microsoft.com/en-us/power-automate/limits-and-config). Solution flows also store run history in Dataverse, for [28 days unless an admin changes it](https://learn.microsoft.com/en-us/power-automate/dataverse/cloud-flow-run-metadata). Export it if you need a longer audit trail

## Error Handling Pattern

```
Scope: Try
  [your actions here]
Scope: Catch (runs after = has failed)
  Send notification or log error
  Terminate (Failed)
```

## Common Gotchas

- `Parse JSON` schema must match exactly - generate it from a sample payload, not by hand
- Throttling on SharePoint connector is aggressive - add delays in high-volume loops
- HTTP connector requires Premium licence - check connector tier before designing a flow
