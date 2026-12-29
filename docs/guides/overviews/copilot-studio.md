---
title: Copilot Studio Overview
description: A practitioner's overview of Microsoft Copilot Studio.
sidebar_position: 4
---

# Copilot Studio Overview

## What is Copilot Studio?

Copilot Studio (formerly Power Virtual Agents) is Microsoft's low-code tool for building custom AI agents. It is built around generative AI and integrates with Microsoft 365 Copilot.

## Key Concepts

| Concept | Description |
|---|---|
| **Topic** | A conversation branch triggered by an intent |
| **Generative answers** | AI-generated responses grounded on your data sources |
| **Actions** | Call Power Automate flows, connectors, or HTTP endpoints |
| **Knowledge** | Documents, URLs, or Dataverse data the agent can reason over |
| **Channel** | Where the agent is published (Teams, web, custom) |

## Practitioner Notes

- **Generative answers** are powerful but need guardrails - choose the content moderation level deliberately and always have a fallback topic
- Classic topics (trigger phrase-based) still have their place for compliance-sensitive or structured processes
- Publishing to **Teams** is the easiest channel - no web embedding complexity
- Use **entity extraction** in topics rather than free-text confirmation - more reliable
- Test coverage: the built-in test chat is good for smoke testing; use the **Analytics** tab in production to find abandonment points

## Common Gotchas

- Usage is billed in [Copilot Credits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), and different features use different amounts. Estimate volume carefully before go-live
- Authentication configuration for end-user identity (SSO) can require a Microsoft Entra ID app registration - not a 5-minute task
- An agent's primary language [can't be changed after you create it](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-first-bot), although you can add secondary languages
