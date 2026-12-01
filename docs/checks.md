<a href="https://libis.github.io/rdm-review-dashboard/"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Overview</button></a> <a href="https://libis.github.io/rdm-review-dashboard/installation.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Installation</button></a> <a href="https://libis.github.io/rdm-review-dashboard/architecture.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Architecture</button></a> <a href="https://libis.github.io/rdm-review-dashboard/backend.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Backend</button></a> <a href="https://libis.github.io/rdm-review-dashboard/frontend.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Frontend</button></a> 

<a href="https://libis.github.io/rdm-review-dashboard/roles.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Roles</button></a> <a href="https://libis.github.io/rdm-review-dashboard/checks.html"><button style="background-color:#147fa1; color:white; border:none; border-radius:8px; padding:8px 14px;">Checks</button></a> <a href="https://libis.github.io/rdm-review-dashboard/emails.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Emails</button></a> <a href="https://libis.github.io/rdm-review-dashboard/review-workflow.html"><button style="background-color:#00407A; color:white; border:none; border-radius:8px; padding:8px 14px;">Review workflow</button></a> 

# Checks and feedback

## Overview

The Review Dashboard uses configurable issue definitions to support dataset review and feedback generation.

The validation framework consists of:

- issue definitions
- autocheck scripts
- validation results


## Workflow

```text
Issue Definition
       │
       ▼
Review Checklist
       │
       ├── Manual Review
       │
       └── Automatic Review
                │
                ▼
         Autocheck Script
                │
                ▼
         Autocheck Result
       │
       ▼
Review Summary
       │
       ▼
Feedback Email
```

The issue definition is the central configuration component. It determines:

- which checks are show in the review checklist;
- how issues are grouped;
- which texts are displayed to reviewers;
- which feedback is sent to dataset contributors.

Autochecks can optionally be linked to issue definitions to assist reviewers by automatically evaluating specific requirements.


## Issue Definition file

Configuration file: config/dataset_issue_definitions.json

Issue definitions define the checklist items that reviewers use during the review process. Each issue appears as a checklist item in the Review Dashboard and can contribute to the automatically generated feedback when datasets are returned for revision.

### Structure

Each issue has the following structure:

```json
{
  "unique_id": {
    "category": "issue_category_to_group_issues",
    "id": "same_as_unique_id",
    "title": "Issue Name",
    "condition": "Condition that the dataset should meet",
    "warning": "Description shown when the issue is present",
    "message": "Feedback sent to dataset contributors"
  }
}
```

### Properties

#### `category`

Groups issues together in the review checklist.

Common categories include:

- files
- metadata
- terms

#### `id`

unique identifier of the issue. This should match the issue name.

#### `title`

Human-readable title shown in the review checklist.

#### `condition`

Describes the expected situation. The reviewer sees this text in the checklist and confirms it when the requirement is met.

#### `warning`

Describes the situation when the issue is present. This text is shown in the review summary.

#### `message`

Detailed guidance for dataset contributors. The message is automatically added to feedback emails when the issue is selected during review. HTML tags may be used, including links to relevant documentation.

### Example


```json
{
  "readme": {
    "category": "files",
    "id": "readme",
    "title": "README",
    "condition": "README.txt or README.md file is present",
    "warning": "A README.txt or README.md file is missing.",
    "message": "A README.txt or README.md file is missing. For more information, see the README guidance..."
  }
}
```

### Representation in the user interface

**Checklist representation**

The issue appears as a checklist item for reviewers ([see screenshot](images/checklist.png)).

**Review summary representation**

Issues that are not resolved appear in the review summary ([see screenshot](images/feedback_email.png)).


## Manual and automatic checks

The platform supports both manual and automatic checks.

### Manual checks

Manual checks require reviewer judgement and are evaluated directly by the reviewer. 
An issue definition is required.

### Automatic checks

Automatic checks use validation scripts to evaluate dataset content and metadata.


An automatic check consists of:

```text
Issue Definition
       │
       ▼
Autocheck Definition
       │
       ▼
Autocheck Script
       │
       ▼
Autocheck Result
```

The reviewer remains responsible for the final review decision.

Autochecks support the review process but do not replace reviewer judgement.


## Autocheck definitions

Configuration file: config/automations/autochecks.json

Autocheck definitions serve two purposes:

- defining a unique identifier for each available autocheck
- providing explanatory help text describing the validation logic


### Structure

```json
{
"name": "readme",
"helpText": "<div>README.txt or README.md file is present...</div>"
}
```

| Property   | Description                                                   |
| ---------- | ------------------------------------------------------------- |
| `name`     | Unique autocheck identifier used throughout the configuration |
| `helpText` | Description of the validation logic. HTML is supported        |


### Usage

The name property acts as the unique identifier of an autocheck and is used to connect issue definitions with validation scripts.

In the Review Dashboard, the helpText is displayed when reviewers click the question mark next to an autocheck in the review checklist. The help text explains the validation logic and helps reviewers interpret the validation result correctly.


## Autocheck scripts

Autocheck scripts perform the actual validation of dataset elements and metadata.

Location: rdm-review-dashboard-backend/src/autochecks


Each script is responsible for:

- executing validation logic;
- evaluating dataset content or metadata;
- generating validation results;
- generating warning messages.

Possible outcomes typically include:

- success
- warning
- failure

Warning messages are displayed when hovering the corresponding checklist item to provide additional context to reviewers.


### Script template

New autocheck scripts can be based on the provided template:

```config/automations/template.py```


```python
from autochecks.check import CheckResult, DatasetContext
from datetime import datetime

def run(context: DatasetContext) -> CheckResult:
    result: bool | None = None
    message: str | None = None
    return CheckResult(result, message, datetime.now())
```

Each autocheck script must implement a `run()` function that accepts a `DatasetContext` object and returns a `CheckResult`.


#### Dataset context

The 'DatasetContext' object provides access to information needed by the validation script.

Depending on the check, this can include:

- dataset metadata
- dataset files
- terms and permissions

#### Warning messages

The warning message provides additional information for reviewers.

Warning messages are displayed in the review dashboard and should clearly explain why the check did not pass. 


### Example

The example below checks whether a dataset contains a README file: 

- Checks positive if 1 README file has been found.
- Gives warning if filesize < 15 bytes.
- Gives warning if multiple README files have been found.


```python
from autochecks.check import CheckResult, DatasetContext
from utils.logging import logging
from datetime import datetime
import time
import re

filesize_in_bytes_ge = 15
fname_matches_regex = r"(?i)^(?:\d+[-_])?read_?me(?:[-_][a-z0-9]+)*(?:\.(?:md|markdown|rst|txt|doc|docx|odt))?$"

r = re.compile(fname_matches_regex)

def is_filename_readme(fname: str)->bool:
    return r.match(fname) != None


def get_readme_files(files):
    result = []
    for file in files:
        fname = file.get("dataFile").get("filename")
        fsize = file.get("dataFile").get("filesize")
        restricted = file.get("restricted")
        if is_filename_readme(fname):
            result.append({
                    "filename": fname,
                    "filesize": fsize,
                    "restricted": restricted
                })
    return result

def check_readme_files(readmes):
    result = None
    warning : str|None = ""

    num_readmes = len(readmes)
    for file in readmes:
        if file.get("filesize") < filesize_in_bytes_ge:
            warning += f"{file.get("filename")} has length < {filesize_in_bytes_ge} bytes. \n "
    if not warning and num_readmes == 1:
        result = True
    if num_readmes == 0:
        warning = "There are no readme files."
    elif num_readmes>1:
        warning += f"There are {num_readmes} readme files."
    if warning == "":
        warning = None
    return result, warning

def run(context: DatasetContext) -> CheckResult:
    readmes = get_readme_files(context.files)
    result, warning = check_readme_files(readmes)
    return CheckResult(result, warning)
```

### Existing autochecks

*Coming soon*


## Adding a new check

The process depends on whether the new check should be evaluated manually or automatically.

### Adding a manual check

1. Add a new issue definition to: dataset_issue_definitions.json
2. Verify that the checklist item appears correctly, the issue is displayed in the review summary, feedback generation works as expected

### Adding an automatic check

1. Add a new autocheck definition to autochecks.json.
2. Create the validation script.
3. Add a corresponding issue definition to dataset_issue_definitions.json.
4. Test the check in the Review Dashboard.
5. Verify that all user-facing texts, help texts, warnings, and recommendations remain consistent across the application.


## Writing guidelines

The following fields should remain aligned:

- title
- condition
- warning
- message

User-facing texts should:

- clearly explain why the issue matters;
- explain how the issue can be resolved;
- use concise and actionable language;
- provide links to relevant guidance where appropriate.
