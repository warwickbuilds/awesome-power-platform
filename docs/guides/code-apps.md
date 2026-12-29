---
title: Get Started with Power Apps Code Apps
description: Create, run and publish a code app, and know when to choose one.
---

# Get Started with Power Apps Code Apps

Code apps are web apps that you write in your own editor, usually with React and TypeScript, and publish to Power Apps. Microsoft hosts the app and handles sign-in, and your code can call Power Platform connectors. They have been [generally available since February 2026](https://www.microsoft.com/en-us/power-platform/blog/power-apps/generally-available-host-and-run-code-apps-in-power-apps/).

This guide is for people who are comfortable with a terminal and want more control than a canvas app gives.

## When to choose one

| Choose | When |
|---|---|
| **Canvas app** | Makers will build and maintain it without writing code |
| **Model-driven app** | It is mostly forms, views and processes over Dataverse |
| **Code app** | You need a custom interface, and have people who can maintain the code |

## Before you start

- An environment with code apps turned on. An admin does this in the [Power Platform admin center](https://admin.powerplatform.microsoft.com) under **Manage** > **Environments** > your environment > **Settings** > **Product** > **Features** > **Enable code apps**.
- A licence for each user, such as Power Apps Premium. [Microsoft lists the other options](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview).
- Node.js (LTS), Git and a code editor.

## Steps

These follow [Microsoft's quickstart](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/create-an-app-from-scratch).

1. Create the project from a template.

   ```bash
   npx degit github:microsoft/PowerAppsCodeApps/templates/vite my-app
   cd my-app
   ```

2. Install the command-line tool and the packages, then connect the project to your environment.

   ```bash
   npm install --global @microsoft/power-apps-cli
   npm install --global @microsoft/power-apps
   npm install
   pa app init
   ```

3. Run it, then open the **Local Play** address in the browser profile you use for Power Platform.

   ```bash
   pa app run
   ```

4. Build and publish.

   ```bash
   npm run build
   pa app push
   ```

:::note[Older tutorials use different commands]

Many posts, including the Inogic one below, use `pac code init` and `pac code push`. Microsoft's quickstart now uses the `pa app` commands shown here.

:::

## Good to know

- Your source code lives in your repository, not in Power Apps. Restoring an earlier version in Power Apps doesn't change your code, so commit before each publish.
- Connections run as the signed-in user, so Dataverse security roles still apply.
- Code apps don't support Power Platform Git integration or SharePoint forms, and don't run in Power Apps for Windows. Check the [current limitations](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview) before you commit to one.
- If an AI assistant writes the code, expect several rounds of fixes. David Wyatt needed about 20 follow-up prompts for a small app.

## Learn more

- [Code apps documentation](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/)
- [Templates and samples from Microsoft](https://github.com/microsoft/PowerAppsCodeApps)
- [Vibe coding a code app](https://dev.to/wyattdave/vibe-coding-a-power-app-the-pro-way-with-code-apps-56dk) by David Wyatt
- [Building a code app with Dataverse and Office 365 Users](https://www.inogic.com/blog/2025/12/building-standalone-apps-with-power-apps-code-apps-using-dataverse-and-office-365-users-connectors-part-1/) by Inogic
