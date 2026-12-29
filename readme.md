# Awesome Power Platform [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of Microsoft Power Platform resources and information

Alongside the list there are [guides](docs/guides), [articles](articles) and [notes](docs/notes).

## Contents

- [Official Documentation](#official-documentation)
- [Power Apps](#power-apps)
- [Power Automate](#power-automate)
- [Copilot Studio and AI](#copilot-studio-and-ai)
- [Power Pages](#power-pages)
- [Power BI](#power-bi)
- [Dataverse](#dataverse)
- [Connectors](#connectors)
- [Developer Tools](#developer-tools)
- [ALM and DevOps](#alm-and-devops)
- [Administration and Governance](#administration-and-governance)
- [Related Tools](#related-tools)
- [Samples](#samples)
- [Learning](#learning)
- [News and Community](#news-and-community)

## Official Documentation

- [Architecture Center](https://learn.microsoft.com/en-us/power-platform/architecture/) - Reference architectures and solution ideas.
- [Microsoft Power Platform](https://www.microsoft.com/en-us/power-platform) - Product home page.
- [Power Platform documentation](https://learn.microsoft.com/en-us/power-platform/) - Starting point for all of the product documentation.
- [Power Platform guidance](https://learn.microsoft.com/en-us/power-platform/guidance/) - Best practices from Microsoft for planning, building and adoption.
- [Well-Architected](https://learn.microsoft.com/en-us/power-platform/well-architected/) - Design recommendations for workloads built on Power Platform.

## Power Apps

- [Canvas app coding guidelines](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/overview) - Microsoft's coding guidelines for Power Apps.
- [Canvas apps documentation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/) - Building apps with full control of the layout.
- [Coding standards for canvas apps](https://www.matthewdevaney.com/power-apps-coding-standards-for-canvas-apps/) - Matthew Devaney's guide to naming, readability, comments and app reviews.
- [Confirm dialog in canvas apps (video)](https://www.youtube.com/watch?v=T9C8LYiYlvg) - Reza Dorrani on the built-in confirm dialog. See the [note](docs/notes/power-apps-confirm-dialog.md).
- [DesignKit 3.5 (video)](https://www.youtube.com/watch?v=OvCYpE3fGKk) - Lukas Pavelka demonstrates a Figma to canvas app workflow that uses YAML import and export.
- [Finding Power Apps formulas (video)](https://www.youtube.com/watch?v=CHHT6fRoOOc) - Ellis Karim introduces a free formula search tool.
- [Generative pages (video)](https://www.youtube.com/watch?v=zaXjH7EOefg) - Powercademy on AI-generated pages in model-driven apps.
- [Live monitor](https://learn.microsoft.com/en-us/power-apps/maker/monitor-overview) - Trace what an app does as it runs, to find errors and slow calls.
- [Model-driven apps documentation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/) - Building apps from your Dataverse data model.
- [Power Apps documentation](https://learn.microsoft.com/en-us/power-apps/) - Official documentation.
- [Power Apps Formula Explorer](https://flowsmadeeasy.com/formula-reference/?view=cards) - Search about 215 Power Fx functions and operators by name or task, with syntax and examples.
- [Power Fx formula reference](https://learn.microsoft.com/en-us/power-platform/power-fx/formula-reference-overview) - Every function, with links to where each one is supported.
- [Power Fx overview](https://learn.microsoft.com/en-us/power-platform/power-fx/overview) - The formula language used across Power Platform.
- [Reusable gallery header (video)](https://www.youtube.com/watch?v=ZNbKjfoXXow) - AI with Isabel builds a gallery header once and reuses it.
- [Reviewing Test Studio](https://dev.to/wyattdave/lets-talk-about-power-apps-test-studio-1bcc) - David Wyatt on what works and what doesn't. See the [note](docs/notes/power-apps-test-studio.md).
- [Test Studio](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio) - Write and run automated tests for canvas apps.

### Code Apps

Web apps built with code, such as React, and hosted in Power Apps. See the [guide](docs/guides/code-apps.md).

- [Building a code app with Dataverse and Office 365 Users](https://www.inogic.com/blog/2025/12/building-standalone-apps-with-power-apps-code-apps-using-dataverse-and-office-365-users-connectors-part-1/) - Inogic tutorial for a personal dashboard, using the older pac code commands.
- [Code apps and the future of canvas apps](https://www.linkedin.com/posts/nunosubtil_canvasapps-codeapps-microsoft-ugcPost-7376016549586997248-4CT8/) - LinkedIn post and discussion started by Nuno Subtil, with a 3D demo.
- [Introduction to code apps](https://rajeevpentyala.com/2025/07/11/power-apps-code-apps/) - Rajeev Pentyala's short overview from the July 2025 early access preview.
- [PowerAppsCodeApps](https://github.com/microsoft/PowerAppsCodeApps) - Microsoft's templates and samples for code apps.
- [Vibe coding a code app](https://dev.to/wyattdave/vibe-coding-a-power-app-the-pro-way-with-code-apps-56dk) - David Wyatt builds a planning poker app with GitHub Copilot and records what went wrong.

### Component Framework (PCF)

- [PCF community resources](https://learn.microsoft.com/en-us/powerapps/developer/component-framework/community-resources) - Microsoft's list of community tools, posts and videos for code components.
- [PCF Gallery](https://pcf.gallery/) - Searchable directory of community-built controls.

### Native Mobile Apps

Standalone iOS and Android apps, in preview. See the [guide](docs/guides/native-mobile-apps.md).

- [Building a native app with an AI agent](https://www.inogic.com/blog/2026/11/build-a-react-native-mobile-app-with-an-ai-agent-using-power-apps-native-apps/) - Inogic tutorial for a site inspection app, from setup to deployment.
- [Power Apps Mobile Preview for iOS](https://apps.apple.com/app/power-apps-mobile-preview/id6753083462) - Microsoft's companion app for testing native apps on a device while you develop.

## Power Automate

- [Create a flow from a template](https://learn.microsoft.com/en-us/power-automate/get-started-logic-template) - Starting from a ready-made cloud flow.
- [Desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction) - Automating desktop and web tasks with robotic process automation.
- [Flow Run Buddy](https://github.com/jsl1995/power-automate-runs) - Chrome extension that shows a cloud flow's last 10 runs beside the designer and exports them to Excel.
- [FlowStudio](https://flowstudio.app/) - Tools for finding and monitoring flows, and an MCP server that lets AI agents debug and build them. Free and paid plans.
- [Power Automate documentation](https://learn.microsoft.com/en-us/power-automate/) - Official documentation.
- [Process mining](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) - Finding bottlenecks and automation opportunities in business processes.
- [Replacing variables with data operations](https://www.linkedin.com/posts/agnius-bartninkas_variables-in-power-automate-cloud-flows-are-share-7376501928970678273-FtWQ/) - LinkedIn post by Agnius Bartninkas. See the [note](docs/notes/power-automate-variables.md).
- [Using coalesce in Power Automate](https://dev.to/wyattdave/power-automate-why-you-should-love-coalesce-3bl2) - David Wyatt on handling nulls with fewer actions. See the [note](docs/notes/power-automate-coalesce.md).

## Copilot Studio and AI

- [AI Builder documentation](https://learn.microsoft.com/en-us/ai-builder/) - Add AI models and prompts to apps and flows.
- [Awesome GitHub Copilot](https://github.com/github/awesome-copilot) - Community collection of agents, instructions, skills and plugins for GitHub Copilot.
- [Claude in Power Apps (video)](https://www.youtube.com/watch?v=FY9WdPmnzNI) - Sean Astrakhan shows four ways to use Claude with Power Apps.
- [Comparing App Builder, Vibe and code apps](https://www.linkedin.com/posts/sriram-sivakumar-25824831_powerapps-codeapps-appbuilder-share-7430509690184159232-Imc4/) - LinkedIn post by Sriram Sivakumar from early 2026. Vibe is now [being retired](docs/notes/power-apps-vibe-retirement.md).
- [Copilot in Power Platform](https://learn.microsoft.com/en-us/power-platform/copilot) - Overview of copilots and generative AI features across the products.
- [Copilot Studio agents in VS Code (video)](https://www.youtube.com/watch?v=wSAyqxunmag) - Nathan Rose builds Power Platform agents with VS Code and an MCP server.
- [Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/) - Official documentation for building agents.
- [Copilot Studio quickstart](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-get-started) - Create, test and publish a first agent.
- [Dataverse MCP in VS Code (video)](https://www.youtube.com/watch?v=5Nmq8_CIBwk) - Sean Astrakhan uses the Dataverse MCP server from VS Code.
- [Dewain Robinson on YouTube](https://www.youtube.com/@Dewain27) - Copilot Studio courses, how-to videos and explainers.

## Power Pages

- [Power Pages documentation](https://learn.microsoft.com/en-us/power-pages/) - Official documentation.
- [Power Pages Web API](https://learn.microsoft.com/en-us/power-pages/configure/web-api-overview) - Reading and writing Dataverse data from a site.

## Power BI

- [DAX function reference](https://learn.microsoft.com/en-us/dax/dax-function-reference) - Syntax and examples for Data Analysis Expressions.
- [On-premises data gateway](https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem) - Connecting Power BI to data on your own network.
- [Power BI documentation](https://learn.microsoft.com/en-us/power-bi/) - Official documentation.
- [Power BI Report Builder](https://learn.microsoft.com/en-us/power-bi/paginated-reports/report-builder-power-bi) - Tool for creating paginated reports.
- [Power BI REST API](https://learn.microsoft.com/en-us/rest/api/power-bi/) - Endpoints for embedding, administration and governance.

## Dataverse

- [Common Data Model](https://learn.microsoft.com/en-us/common-data-model/) - Shared, standard schemas for business data.
- [Community tools for Dataverse](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/community-tools) - Microsoft's directory of tools built by the community.
- [Configuration Migration tool](https://learn.microsoft.com/en-us/power-platform/admin/manage-configuration-data) - Moving configuration data between environments.
- [Dataverse documentation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/) - Official documentation for makers.
- [Dataverse SDK for .NET](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/overview) - Working with Dataverse from .NET code and plug-ins.
- [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview) - OData REST API for Dataverse.
- [FetchXML Builder](https://fetchxmlbuilder.com/) - Create and test FetchXML queries.
- [Plugin Trace Viewer](https://jonasr.app/ptv/) - Filter and investigate the plug-in trace log.
- [SQL 4 CDS](https://www.xrmtoolbox.com/plugins/MarkMpn.SQL4CDS/) - Query and change Dataverse data using standard SQL syntax.

## Connectors

- [Connector certification](https://learn.microsoft.com/en-us/connectors/custom-connectors/submit-certification) - How to publish a connector for everyone to use.
- [Connector reference](https://learn.microsoft.com/en-us/connectors/connector-reference/) - Every connector, with filters for tier, product and publisher.
- [Connectors documentation](https://learn.microsoft.com/en-us/connectors/) - Connector reference and custom connector documentation.
- [Custom connectors](https://learn.microsoft.com/en-us/connectors/custom-connectors/) - Wrapping your own API for use in apps, flows and agents.

## Developer Tools

- [Dataverse DevTools for VS Code](https://marketplace.visualstudio.com/items?itemName=danish-naglekar.dataverse-devtools) - Connect to environments, generate TypeScript definitions and create projects.
- [Developer documentation](https://learn.microsoft.com/en-us/power-platform/developer/) - Extending Power Platform with code.
- [Power Automate Utility for VS Code](https://marketplace.visualstudio.com/items?itemName=PowerDevBox.power-automate-utility) - Expression IntelliSense, and editing of solution cloud flows from VS Code.
- [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction) - The pac command-line tool for environments, solutions, code components and more.
- [Power Platform Tools for Visual Studio](https://marketplace.visualstudio.com/items?itemName=microsoft-IsvExpTools.PowerPlatformTools) - Create, debug and deploy plug-ins from Visual Studio.
- [PP:UNDOC](https://ppundoc.com/#collections) - Community catalogue of undocumented Power Platform APIs, which are unsupported and can change without notice.
- [PP:UNDOC API Router](https://chromewebstore.google.com/detail/ppundoc-api-router/efakhdnmddlamlmfaejmiloblcomdafk) - Chrome extension for calling the PP:UNDOC endpoints. It captures your Power Platform access tokens, so use it with a test account.
- [XrmToolBox](https://www.xrmtoolbox.com/) - Free Windows application with a large library of Dataverse tools.

## ALM and DevOps

- [ALM guide](https://learn.microsoft.com/en-us/power-platform/alm/) - Application lifecycle management with Power Platform.
- [GitHub Actions for Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/devops-github-actions) - Automate solution builds and deployments from GitHub.
- [Power Platform meets Terraform (video)](https://www.youtube.com/watch?v=s20DNiE57H4) - Microsoft Community Learning session on using Terraform with Power Platform.

## Administration and Governance

- [Administration documentation](https://learn.microsoft.com/en-us/power-platform/admin/) - Managing environments, security, capacity and policies.
- [CoE Starter Kit](https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit) - Governance kit that is no longer actively maintained. See the [guide to what replaces it](docs/guides/center-of-excellence-starter-kit.md).
- [Data policies (video)](https://www.youtube.com/watch?v=cFFfjAeB6fQ) - Power Squared on data policies, which used to be called DLP policies.
- [Environment creation (video)](https://www.youtube.com/watch?v=xF4pYQqkkao) - Power Squared on naming, settings and environment types.
- [Licensing guidance](https://www.microsoft.com/licensing/guidance/Power-Platform) - Microsoft's detailed guide to plans, add-ons and included use rights.
- [Licensing overview](https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus) - How Power Platform products are licensed.
- [Power Platform inventory](https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory) - Tenant-wide view of apps, flows and agents.
- [ScubaGear](https://github.com/cisagov/ScubaGear) - Free CISA tool that checks a Microsoft 365 tenant, including Power Platform and Power BI, against security baselines.
- [Security overview](https://learn.microsoft.com/en-us/power-platform/admin/security/security-overview) - Security features and settings for administrators.

## Related Tools

SharePoint, Azure and migration tools that often sit alongside Power Platform.

- [Azure diagram agent skill](https://thomasthornton.cloud/azure-diagram-agent-skill-with-draw-io-mcp/) - Thomas Thornton's GitHub Copilot skill for drawing Azure architecture diagrams with Draw.io.
- [Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/) - Custom server-side code to call from apps and flows. See the [guide](docs/guides/related/azure-function-apps.md).
- [Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/) - Workflows for enterprise integration. See the [guide](docs/guides/related/azure-logic-apps.md).
- [Copilot in SharePoint](https://techcommunity.microsoft.com/blog/spblog/sharepoint-ai-innovations-hit-ga-powering-new-copilot-app-and-agents/4555724) - Microsoft's September 2026 announcement of general availability and billing.
- [Creating SharePoint pages with Copilot](https://m365admin.handsontek.net/create-edit-sharepoint-pages-copilot-powered-ai/) - Rollout dates and licence needs for the AI page authoring panel.
- [PnP Modern Search](https://microsoft-search.github.io/pnp-modern-search/) - Configurable search web parts for SharePoint Online. See the [guide](docs/guides/related/pnp-modern-search.md).
- [PnP PowerShell](https://pnp.github.io/powershell/) - Community module for automating SharePoint and Microsoft 365. See the [guide](docs/guides/related/pnp-powershell.md).
- [Securing SharePoint lists used by Power Apps](https://espc.tech/learning-hub/blog/how-to-secure-sharepoint-lists-used-for-power-apps/) - Craig White's walkthrough. See the [guide](docs/guides/secure-sharepoint-lists.md).
- [ShareGate](https://sharegate.com/) - Commercial tool for migrating SharePoint content. See the [guide](docs/guides/related/sharegate-migration.md).

## Samples

- [Copilot Studio samples](https://github.com/microsoft/CopilotStudioSamples) - Samples from Microsoft for Copilot Studio.
- [PnP Power Platform samples](https://pnp.github.io/powerplatform-samples/) - Community gallery of apps, automations, agents and solutions.
- [PnP Power Platform snippets](https://pnp.github.io/powerplatform-snippets/) - Smaller community snippets to reuse.

## Learning

- [AI Architects Accelerator](https://www.untethered365.com/architects-accelerator) - Paid eight-week mentorship program for Power Platform architects, from Untethered 365.
- [Cross-training reading lists](https://www.linkedin.com/posts/kolota_powerautomate-powerapps-powerplatform-share-7376040783381942273-oZO7/) - Tyler Kolota's collected posts and videos for Power Automate, Power Apps, SharePoint and Power BI.
- [Power Apps Developer Plan](https://learn.microsoft.com/en-us/power-platform/developer/plan) - Developer environments for building and testing.
- [Power Platform cheat sheet](https://www.linkedin.com/posts/howdangrashid_powerplatform-powerapps-powerautomate-share-7375176025074200576-7vE9/) - One-page summary by Howdang Rashid. The high-resolution version needs a newsletter sign-up.
- [Power Platform fundamentals](https://learn.microsoft.com/en-us/training/paths/pl-900-power-platform-fundamentals/) - Microsoft Learn path covering the basics.
- [Power Platform Fundamentals certification (PL-900)](https://learn.microsoft.com/en-us/credentials/certifications/power-platform-fundamentals/) - Entry-level Microsoft certification.
- [Powercademy](https://www.powercademy.com/) - Power Platform and Copilot Studio courses with labs. Free and paid plans.

## News and Community

- [Dynamics 365 and Power Platform release plans](https://learn.microsoft.com/en-us/dynamics365/release-plans/) - What is planned and what has shipped.
- [Isha Kapoor on LinkedIn](https://www.linkedin.com/in/ishakapoor/) - Copilot Studio architecture and governance for large organisations.
- [Microsoft Power Platform on YouTube](https://www.youtube.com/@mspowerplatform) - Official video channel.
- [Power Platform blog](https://www.microsoft.com/en-us/power-platform/blog/) - Official announcements and monthly feature updates.
- [Power Platform Community](https://community.powerplatform.com/forums) - Official forums and user groups.
- [Power Platform Community Conference](https://powerplatformconf.com/) - Annual community conference.
- [Power Platform developer blog](https://devblogs.microsoft.com/powerplatform/) - Posts from Microsoft for developers.
- [r/PowerApps](https://www.reddit.com/r/PowerApps/) - Power Apps community on Reddit.
- [Rafsan Huseynov on LinkedIn](https://www.linkedin.com/in/rafsanhuseynov/) - Microsoft MVP covering Copilot Studio, AI agents and Power Platform.
- [Release planner](https://releaseplans.microsoft.com/) - Browse planned and released features.
- [Shane Young on YouTube](https://www.youtube.com/@shanescows) - Power Apps and Power Platform tutorials.

## Contribute

Contributions welcome! Read the [contribution guidelines](contributing.md) first.
