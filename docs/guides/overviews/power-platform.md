---
title: Power Platform Overview
description: A practitioner's overview of the Microsoft Power Platform.
sidebar_position: 1
---

# Power Platform Overview

## What is Power Platform?

Microsoft Power Platform is a suite of low-code/no-code tools for building applications, automating processes, and analysing data. It sits on top of the Microsoft 365 and Azure ecosystems.

## Core Products

| Product | Purpose |
|---|---|
| **Power Apps** | Build custom apps (canvas and model-driven) |
| **Power Automate** | Automate workflows and processes |
| **Power BI** | Data visualisation and reporting |
| **Power Pages** | Build external-facing websites |
| **Copilot Studio** | Build custom AI agents |

## Key Concepts

### Dataverse
The underlying data platform. Structured, relational storage that integrates natively with all Power Platform products. Preferred over SharePoint lists for anything beyond simple scenarios.

### Connectors
Pre-built integrations to hundreds of external services (Microsoft 365, Salesforce, ServiceNow, etc.). Available in Standard and Premium tiers.

### Environments
Isolated containers for apps, flows, and data. Use separate environments for Development, Test, and Production.

:::warning[Unmanaged developer environments are going away]

This includes the ones created by signing up for the Power Apps Developer Plan. Microsoft marks them as suspended from 15 December 2026 and [starts deleting them on 15 January 2027](https://learn.microsoft.com/en-us/power-platform/developer/plan). To keep your work, turn on Managed Environments or move your solutions to another environment.

:::

### Licensing
Licensing is complex and changes frequently. Always verify against the [official licensing guidance](https://www.microsoft.com/licensing/guidance/Power-Platform). Key distinction: Standard connectors are included in M365 plans; Premium connectors and Dataverse require standalone Power Apps/Automate licences.

## Practitioner Notes

- The Admin Centre is your control panel - [admin.powerplatform.microsoft.com](https://admin.powerplatform.microsoft.com)
- Set up tenant-wide inventory, usage and monitoring in the admin centre early in any enterprise rollout. The CoE Starter Kit used to fill this role but is [no longer maintained](../center-of-excellence-starter-kit.md)
- Set up governance and [data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention) (often called DLP policies) before broad adoption
- Check Microsoft's [list of deprecations](https://learn.microsoft.com/en-us/power-platform/important-changes-coming) regularly
