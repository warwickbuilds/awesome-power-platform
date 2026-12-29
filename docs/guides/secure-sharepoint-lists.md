---
title: Secure SharePoint Lists Used by Power Apps
description: Limit what people can do in a SharePoint list when they go around your app.
---

# Secure SharePoint Lists Used by Power Apps

Anyone who uses a canvas app built on a SharePoint list also has access to that list. If they find the site, they can skip your app's screens, filters and checks. This guide covers how to limit what they can do there.

It draws on [Craig White's walkthrough](https://espc.tech/learning-hub/blog/how-to-secure-sharepoint-lists-used-for-power-apps/), which has more detail on each step.

## Before you start

- You need to be an owner of the SharePoint site.
- Have an ordinary user account ready for testing. Owners see everything, so testing as yourself proves nothing.

## Steps

1. **Give app users Contribute instead of Edit.** The site's Members group has [Edit by default](https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels), which lets people delete whole lists. Contribute still lets them work with items.
2. **Create a custom permission level if Contribute is too much.** Copy an existing level and remove what you don't want, such as deleting items.
3. **Limit people to their own items, if that suits the app.** In the list's advanced settings, use the item-level permissions to control which items people can read and edit.
4. **Turn off editing in grid view.** It is also in the list's advanced settings, and stops bulk changes that are hard to undo.
5. **Set permissions per item with a flow, only if you need to.** A flow can stop sharing a new item and then grant access to specific people. SharePoint supports 50,000 items with their own permissions in a list, but [recommends no more than 5,000](https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits).
6. **Test with the ordinary account.** Open the list directly in the browser, not through the app.

## What doesn't secure a list

- **Filtering in the app.** The data is still in the list.
- **A list view filtered to [Me].** People can switch views or open an item from a link.
- **Hiding the list.** It makes the list harder to find, but doesn't change who has access.

If different people need to see different rows or columns, consider Dataverse, which has security roles and column-level security.

## Learn more

- [Permission levels in SharePoint](https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels)
