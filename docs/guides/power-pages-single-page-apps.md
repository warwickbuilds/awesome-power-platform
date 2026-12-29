---
title: Host a Single-Page App on Power Pages
description: Upload a React, Angular or Vue site to Power Pages and avoid the usual deployment problems.
---

# Host a Single-Page App on Power Pages

Power Pages can host a site that you build as a single-page app (SPA) in your own editor. You keep Power Pages sign-in, web roles and table permissions, and bring your own front end.

## Before you start

- Admin access to a Power Pages environment.
- Power Platform CLI (`pac`) 1.44 or later, signed in to that environment.
- A front-end project in React, Angular or Vue, in a Git repository. Power Platform Git integration doesn't cover these sites, so your repository is the only full copy of the source.

## Steps

These follow [Microsoft's instructions](https://learn.microsoft.com/en-us/power-pages/configure/create-code-sites).

1. **Allow JavaScript uploads.** In the Power Platform admin center, open the environment's **Settings** > **Product** > **Privacy + Security** and remove `js` from **Blocked Attachments**. This applies to the whole environment, so check with whoever looks after its security.
2. **Add `powerpages.config.json`** to the root of your project.

   ```json
   {
     "$schema": "https://www.schemastore.org/powerpages.config.json",
     "siteName": "Contoso site",
     "compiledPath": "dist",
     "defaultLandingPage": "index.html",
     "bundleFilePatterns": ["index-*.js", "index-*.css"]
   }
   ```

3. **Build and upload.**

   ```bash
   npm run build
   pac pages upload-code-site --rootPath .
   ```

4. **Activate the site.** In Power Pages, open **Inactive sites**, find it and select **Reactivate**. You only do this once.

## Stop old files piling up

Build tools such as Vite put a new code in file names on each build. The upload only deletes old files that match `bundleFilePatterns`, so anything you haven't listed stays in the site.

- Add a pattern for every kind of file your build produces, including fonts.
- Or group large libraries into named chunks and remove the changing codes, so that each build replaces the same files. Browsers may then keep an old copy for longer.

## Common problems

- **You see the wrong site or an empty one.** Check that the site uses the enhanced data model. One author lost over an hour to a site created with the standard model.
- **Your changes don't appear.** Purge the site cache in the admin center.
- **Sign-in fails while you develop locally.** Microsoft's instructions for calling the Web API from your computer say to use ADAL.js, and that MSAL.js isn't compatible.
- **Data calls are refused.** Turn on the Web API for each table, then set its table permissions and web roles.

## What you give up

Liquid templates, the pages and styling workspaces, built-in lists and forms, and built-in support for several languages aren't available. Search engine support is limited.

## Learn more

- [Create and deploy a single-page application](https://learn.microsoft.com/en-us/power-pages/configure/create-code-sites) on Microsoft Learn
- [Keeping a Power Pages SPA clean](https://dev.to/_neronotte/power-pages-spa-learning-by-doing-keep-it-clean-mg4)
- [Vibe coding a Power Pages SPA](https://dev.to/_neronotte/vibe-coded-power-pages-spa-unfiltered-11a6)
