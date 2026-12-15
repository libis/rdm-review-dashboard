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
- The huey task queue only served those endpoints: `autochecks/autocheck_tasks.py`, the huey setup in
  `autochecks/autocheck_cfg.py` and the `autocheck-consumer` Makefile target. The dashboard's own
  `issues/autochecks/:update` runs the checks in the web process. rdm-deployment no longer runs the
  `review_tasks` consumer.
- After the code above is gone, in rdm-deployment: the `CheckMyDatasetUIPath` and `checkMyDatasetIssueDefinitionsFile`
  keys in `backend_config.json` (the file the second one points to is already removed), and the `huey_*` keys.
- `rdm-review-dashboard-ui/src/assets/settings.json` still has the checker keys `introHTML`,
  `allChecksSucceededHTML` and `noResultWarning`.

## Noticed along the way

- `rdm-check-my-dataset/package-lock.json` is out of sync with `package.json` (undici, @angular/cdk), so
  `npm ci` fails and every build rewrites the lock file.
- The image tag stays `1.5.1` across builds, so nobody can tell which build runs where. Bump it per release.
- Angular 21 does not support Node 26, which `.tool-versions` pins; the build warns.
- The "Python tests" job in `run-unit-tests.yml` runs Python 3.11, but `tests/test_shelve_resources.py` uses
  f-strings that need 3.12 or newer, so it fails at collection. The image uses Python 3.14.
- Check My Dataset: never used are `Config.apiUrl`, `Config.introHTML`, `models/dataset.ts`, the `HttpClient`
  injected in `checks.ts`, and `@if (true)` in `checks.html`.
