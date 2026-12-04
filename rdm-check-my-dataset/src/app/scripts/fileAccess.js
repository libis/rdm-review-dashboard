import { checkResult, citation, filesOf } from './metadata.js';

const warningNoResult = "Could not be determined.";

function getRestrictedFiles(files) {
  return files.filter((file) => file?.restricted === true);
}

export function checkFileAccess(context) {
  let result = null;
  let warning = null;

  const access = citation(context).access?.accessRights;
  const files = filesOf(context);

  if (files.length === 0) {
    result = null;
    warning = 'No files in dataset.';
    return checkResult(result, warning);
  }

  switch (access) {
    case 'open': {
      const restrictedFiles = getRestrictedFiles(files);
      if (restrictedFiles.length > 0) {
        warning = "At least one file isn't open.";
      } else {
        result = true;
      }
      break;
    }

    case 'closed':
      if (files.every((file) => file?.restricted === true
          && file?.dataFile?.fileAccessRequest === false)) {
        warning = 'All files are closed, README might be unnecessarily closed.';
      } else if (files.every((file) => file?.restricted === false)) {
        warning = 'No files are closed.';
      } else if (files.every((file) => file?.dataFile?.fileAccessRequest === true)) {
        warning = 'Access requests are enabled.';
      }
      break;

    case 'restricted':
      if (files.every((file) => file?.restricted === true
          && file?.dataFile?.fileAccessRequest === false)) {
        warning = 'All files are closed, README might be unnecessarily closed.';
      } else if (files.every((file) => file?.restricted === false)) {
        warning = 'No files are restricted.';
      }
      break;

    case 'embargoed':
      if (files.every((file) => (file?.restricted === true
          && file?.dataFile?.fileAccessRequest === false)
          || file?.dataFile?.embargo)) {
        result = true;
      } else if (files.some((file) => (file?.restricted === false
          || file?.dataFile?.fileAccessRequest === false)
          && !file?.dataFile?.embargo)) {
        // There exists at least one file that is not restricted or access requestable and not embargoed
        warning = 'Not all files are closed or embargoed, check if this makes sense.';
      } else if (files.every((file) => file?.restricted === false
          || file?.dataFile?.embargo)) { // no file is closed or embargoed
        warning = 'No files are closed';
      } else if (files.some((file) => file?.restricted === true // at least one file for which access can be requested
          && file?.dataFile?.fileAccessRequest === true)) {
        warning = 'Access requests are enabled, early access is not possible for embargoed data.';
      }
      break;
  }

  const additionalInfo = {};
  if (!result && !warning) {
    warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
