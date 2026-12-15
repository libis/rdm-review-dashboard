# TODO

Check My Dataset is no longer served from the review image. The proxy serves it as static files from
rdm-deployment (`config/proxy/html/check-my-dataset`), and the Dataverse tool points to `/check-my-dataset/`.
To publish a change in `rdm-check-my-dataset`, run `make refresh_check_my_dataset_deploy` and commit the result
in rdm-deployment. The texts (settings, issue definitions, header, footer, logo) and the checks live in that
folder's `assets/`. Like the Python autochecks, each check is `assets/checks/<script>.js` exporting `run(context)`.

## Check My Dataset leftovers in the review dashboard

- Makefile: `build-check`, and `build-image` copying `rdm-check-my-dataset/dist` into the image.
  `BASE_HREF_CHECK` in `env.dev`, `env.local` and `env.prod`.
- Backend `main.py`: the `/check/` and `/check/assets/` mounts, the `/check/` branch in `redirect_to_index`,
  the required `CheckMyDatasetUIPath` setting and `CHECK_UI_BASE_HREF`.
- Backend endpoints of the older checker that no UI calls: `POST .../:startChecks`, `GET .../:pollResults`,
  `GET .../draft/metadata`, `GET .../draft/info` and `GET .../draft/files` in `views/datasets.py`. With them
  `autochecks/autocheck_orchestrator.py`, `read_check_my_dataset_issue_definitions` in `services/issue.py` and
  the required `checkMyDatasetIssueDefinitionsFile` setting.
- After the code above is gone, in rdm-deployment: `config/review-dashboard/check_my_dataset_issue_definitions.json`
  and the `CheckMyDatasetUIPath` and `checkMyDatasetIssueDefinitionsFile` keys in `backend_config.json`.
- `rdm-review-dashboard-ui/src/assets/settings.json` still has the checker keys `introHTML`,
  `allChecksSucceededHTML` and `noResultWarning`.

## Noticed along the way

- `rdm-check-my-dataset/package-lock.json` is out of sync with `package.json` (undici, @angular/cdk), so
  `npm ci` fails and every build rewrites the lock file.
- The image tag stays `1.5.1` across builds, so nobody can tell which build runs where. Bump it per release.
- Angular 21 does not support Node 26, which `.tool-versions` pins; the build warns.
- 3 of the 5 unit tests in `rdm-check-my-dataset` fail on main (the generated "should create" specs).
- Check My Dataset: `Config.apiUrl` and `Config.introHTML` are never used, and `scripts/readme.js` logs the
  dataset's file list to the browser console.
- Check My Dataset: "All checks passed" can never show. `format` never returns true, `fileAccess` never returns
  true for restricted or closed datasets, and since 189f726 a check without a result counts as not passed.
