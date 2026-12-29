---
title: Pre-Approval Step in Power Platform Pipelines
---

# Pre-Approval Step in Power Platform Pipelines

If you have a flow that rewrites connections or connection references during a delegated deployment, move that work to the new pre-approval step. The deployment settings are now locked once a deployment is waiting for approval.

1. Update the Pipelines solutions to version 9.2.26121.261207023 or later.
2. On the deployment stage record, turn on **Pre-Approval Step Required**. It is off for existing stages.
3. Create a cloud flow that starts on `OnPreApprovalStarted` and rewrites the deployment settings.
4. End that flow with the `OnPreApprovalCompleted` action. The deployment then moves on to approval.

- Keep the approval itself in a separate flow that starts on `OnApprovalStarted`.
- The action that updates the status has to run with the stage owner's connection.

This comes from [Matt Collins-Jones' post](https://www.mattcollinsjones.co.uk/single-post/power-platform-pipelines-preapproval-steps). Microsoft's [page on extending pipelines](https://learn.microsoft.com/en-us/power-platform/alm/extend-pipelines) covers the other steps, but didn't mention this one when this note was written in December 2026.
