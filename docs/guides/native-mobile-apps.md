---
title: Build a Native Mobile App with Power Apps
description: Generate a native iOS and Android app with an AI coding agent and test it on your phone.
---

# Build a Native Mobile App with Power Apps

Power Apps native apps are standalone iOS and Android apps. You describe the app to an AI coding agent, approve its plan, and it generates a React Native project connected to Dataverse and Power Platform connectors.

:::warning[Preview]

Native apps are in [preview](https://learn.microsoft.com/en-us/power-apps/mobile/native-apps/overview), so don't use them in production. The steps may change.

:::

## When to choose one

Microsoft suggests native apps for demanding performance, deep use of device hardware, or an app that has to feel fully native. It doesn't recommend them for a quick first version. For that, use a canvas app in the Power Apps mobile app.

## Before you start

- Node.js 24, and Git 2.30 or later.
- An AI coding agent: GitHub Copilot CLI, Claude Code, or VS Code with Copilot Chat.
- An environment with Dataverse, and the System Customizer role if the agent will create tables.
- Someone who can create a Microsoft Entra app registration.
- Microsoft's companion app on your phone. The documentation calls it Power Apps Developer, but the [iOS listing](https://apps.apple.com/app/power-apps-mobile-preview/id6753083462) is named Power Apps Mobile Preview.

## Steps

These follow [Microsoft's quickstart](https://learn.microsoft.com/en-us/power-apps/mobile/native-apps/quickstart-native-apps).

1. Create the project.

   ```bash
   npx degit microsoft/power-platform-skills/plugins/mobile-apps/template#main field-inspector
   cd field-inspector
   npm install
   ```

2. Install the plugin for your agent. For Claude Code:

   ```bash
   claude plugin marketplace add microsoft/power-platform-skills
   claude plugin install mobile-app@power-platform-skills --scope user
   ```

   For GitHub Copilot CLI:

   ```bash
   copilot plugin marketplace add microsoft/power-platform-skills
   copilot plugin install mobile-app@power-platform-skills
   ```

3. Start your agent in the project folder and describe the app.

   ```text
   /create-mobile-app "An app for recording site inspections with photos and a pass or fail result"
   ```

4. Review each part of the plan: data model, device features, connectors and screens. Check the tables closely, because they are created in your environment.
5. Provide the client ID of your Entra app registration when asked.
6. Run the app, then scan the QR code with the companion app.

   ```bash
   npm run dev
   ```

7. Publish it to your environment by running `/deploy` in the agent.

## Good to know

- Your phone and computer need to be on the same network. If they can't be, Inogic's tutorial uses `npm run dev -- --tunnel`.
- Push notifications, Power Automate flows and converting an existing canvas app aren't supported yet.
- App store and device management releases go through Wrap, which usually needs an admin.

## Learn more

- [Native apps overview](https://learn.microsoft.com/en-us/power-apps/mobile/native-apps/overview)
- [Building a native app with an AI agent](https://www.inogic.com/blog/2026/11/build-a-react-native-mobile-app-with-an-ai-agent-using-power-apps-native-apps/) by Inogic
