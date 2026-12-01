<a href="https://libis.github.io/rdm-review-dashboard/"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Overview</button></a> <a href="https://libis.github.io/rdm-review-dashboard/installation.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Installation</button></a> <a href="https://libis.github.io/rdm-review-dashboard/architecture.html"><button style="background-color:#147fa1; color:white; border:none; border-radius:8px; padding:8px 14px;">Architecture</button></a> <a href="https://libis.github.io/rdm-review-dashboard/backend.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Backend</button></a> <a href="https://libis.github.io/rdm-review-dashboard/frontend.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Frontend</button></a> 

<a href="https://libis.github.io/rdm-review-dashboard/roles.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Roles</button></a> <a href="https://libis.github.io/rdm-review-dashboard/checks.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Checks</button></a> <a href="https://libis.github.io/rdm-review-dashboard/emails.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Emails</button></a> <a href="https://libis.github.io/rdm-review-dashboard/review-workflow.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Review workflow</button></a> 

# Architecture

The review dashboard is a web application that supports dataset review, feedback, and curation workflows for Dataverse repositories.

The platform consists of:

- Backend (Python)
- Frontend (Angular)
- Dataverse integrations
- A configurable review and feedback framework
- An automated validation (autocheck) framework


## System architecture

The platform integrates with several Dataverse components.


``` mermaid 
flowchart TB  

DV[Dataverse]  
PG[PostgreSQL]  
SOLR[Solr]  
API[Native API]  

BE[Review Dashboard Backend]  
UI[Review Dashboard UI]  
CMD_UI[Check My Dataset UI]  

DV --- PG  
DV --- SOLR  
DV --- API  
PG --- BE  
SOLR --- BE  
API --- BE  
BE --- UI
BE --- CMD_UI
```
### Dataverse

Dataverse serves as the system of records for datasets, metadata and permissions.

The Review Dashboard does not replace Dataverse workflows; instead, it adds structured review and feedback functionality on top of existing Dataverse functionality.

### PostgreSQL

The backend accesses the Dataverse PostgreSQL database to retrieve dataset and repository information efficiently.

### Solr

Solr is used for fast retrieval and indexing of dataset information.

### Dataverse native API

Operations that modify dataset state, such as returning datasets for revision and publication actions, use the Dataverse Native API.

### Backend

The backend provides

- Dataset retrieval
- Review workflow management
- Reviewer assignment
- Role management
- Autocheck execution
- Feedback generation

Backend includes a Huey based task consumer that runs Python scripts  on specified number of workers. It can be configured to use Redis or Filesystem as task broker.  

The backend can also serve the frontend applications as static content.

More information, see: [Backend](backend.md)

### Frontend

The frontend provides:

- Overview of the datasets in review
- Assignment management
- Review checklist
- Review notes
- Feedback interface
- Administrative functionality

It communicates exclusively with the backend.

More information, see: [Frontend](frontend.md)


## Review workflow

The Review Dashboard supports the following review workflow:


```text
Researcher
     │
     ▼
Submit dataset for review
     │
     ▼
Dataset appears in review queue
     │
     ▼
Reviewer assignment
     │
     ▼
Review checklist
     │
     ▼
Autocheck execution
     │
     ▼
Manual review
     │
     ▼
Feedback generation
     │
     ▼
Return for revision
            or
         Publish
```

More information, see: [Review workflow](review-workflow.md)


## Validation and review framework

The validation framework is driven by issue definitions and autocheck scripts. 

The Dashboard uses these components to support review workflows and feedback generation.

For a detailed description of the configuration of checks and feedback, see: [Checks](checks.md). 


```text
Issue Definition
       │
       ▼
Review Checklist
       │
       ▼
Reviewer Evaluation
       │
       ▼
Feedback Generation
       │
       ▼
Feedback Email

Optional:

Autocheck Script
       │
       ▼
Automatic Evaluation
```

Selected review issues are automatically converted into dataset feedback and incorporated into configurable email templates. More information, see: [Emails](emails.md).


## 4. Authentication and authorization

Authenticated user information is retrieved from HTTP request headers configured in the backend. User permissions are derived from Dataverse permissions and role mappings.

For details about role configuration and permission mapping, see: [Roles](roles.md).