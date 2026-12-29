---
title: What to Know Before Using Test Studio
---

# What to Know Before Using Test Studio

[Test Studio](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio) records and runs tests for canvas apps. The recorder makes simple tests quick to set up, but check these limits first.

- It [doesn't support](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio) components, PCF controls, nested galleries, media controls or person columns.
- It doesn't work with an app that has Git version control turned on.

David Wyatt also found that:

- You often have to publish the app before you can run a test.
- Saving results to Dataverse adds a premium connection to the app, which every user has to approve.
- Steps can't be copied, and tests exported as YAML can't be imported again.
- Some runs open the app and then do nothing, so run a failed test again before you trust the result.

From [David Wyatt's review of Test Studio](https://dev.to/wyattdave/lets-talk-about-power-apps-test-studio-1bcc).
