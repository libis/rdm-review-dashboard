<a href="https://libis.github.io/rdm-review-dashboard/"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Overview</button></a> <a href="https://libis.github.io/rdm-review-dashboard/installation.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Installation</button></a> <a href="https://libis.github.io/rdm-review-dashboard/architecture.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Architecture</button></a> <a href="https://libis.github.io/rdm-review-dashboard/backend.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Backend</button></a> <a href="https://libis.github.io/rdm-review-dashboard/frontend.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Frontend</button></a> 

<a href="https://libis.github.io/rdm-review-dashboard/roles.html"><button style="background-color:#147fa1; color:white; border:none; border-radius:8px; padding:8px 14px;">Roles</button></a> <a href="https://libis.github.io/rdm-review-dashboard/checks.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Checks</button></a> <a href="https://libis.github.io/rdm-review-dashboard/emails.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Emails</button></a> <a href="https://libis.github.io/rdm-review-dashboard/review-workflow.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Review workflow</button></a> 

# Roles and permissions

## Overview

The Review Dashboard supports role-based access control to ensure that users can only access datasets for which they have the appropriate permissions.

User access is determined through Dataverse role assignments and configurable role mappings.


## Access model

Access to datasets is based on the permissions a user already has in Dataverse. As a general principle, users can only access datasets that they are permitted to view or manage in Dataverse itself.

Typical examples include:

- Curators and reviewers accessing datasets assigned to them or available for review through the Review Dashboard.
- Repository administrators overseeing all datasets within their repository.

## Roles

The review dashboard provides two primary roles:

- Reviewer
- Administrator

These roles correspond to existing Dataverse roles and can be mapped through the application configuration. 


| Review dashboard role | Dataverse role |
|----------------------|----------------|
| Reviewer | Curator |
| Administrator | Admin |

Actual mappings are configurable and may vary between installations.


### Reviewer

The reviewer role corresponds to the Dataverse Curator role.

Reviewers perform the day-to-day review of datasets:

- Viewing datasets submitted for review
- Assigning datasets to themselves
- Completing review checklists
- Running and reviewing autocheck results
- Adding review notes
- Generating reviewer feedback
- Returning datasets for revision
- Publishing reviewed datasets


### Administrator

The administrator role corresponds to the Dataverse Admin role.

Administrators have all Reviewer capabilities and additional permissions required to manage and oversee the review process.

Typical administrator activities include:

- Taking over reviews from other reviewers
- Managing exceptional review situations
- Handling repository-level administrative tasks


## Authentication

Authenticated user information is obtained from HTTP request headers provided by the surrounding authentication infrastructure.

Once authenticated, users are assigned permissions based on their Dataverse group membership and configured role mappings.

For more information, see:

- [Backend](backend.md)
- [Architecture](architecture.md)
