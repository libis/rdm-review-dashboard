// Template for a Check My Dataset check, the JS counterpart of config/automations/template.py.
// A deployment puts its checks in assets/checks/<script>.js and names <script> in the "script"
// field of assets/issue-definitions.json; the app loads them at runtime and calls run(context).
// The context has metadata (the flattened metadata blocks), files, license and metadataJson
// (the whole dataset version). Return result true (passed), false (failed) or null (no result),
// and a warning text or null.
export function run(context) {
  const result = null;
  const warning = null;
  return { result, warning };
}
