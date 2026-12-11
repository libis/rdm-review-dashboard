import { checkResult, filesOf, filenameOf } from './metadata.js';

const warningNoFilesInDataset = 'No files in dataset.';
const warningAtLeastOneMissingExtension = 'Some files may be missing a file extension.';
const warningNoResult = "Could not be determined.";

// Equivalent of pathlib.Path(fname).suffix != ''
function hasExtension(filename) {
  const name = String(filename ?? '').split('/').at(-1);
  const dot = name.lastIndexOf('.');
  return dot > 0 && dot < name.length - 1;
}

export function checkFileExtensions(context) {
  let result = null;
  let warning = null;

  const files = filesOf(context);
  if (files.length === 0) {
    result = null;
    warning = warningNoFilesInDataset;
    return checkResult(result, warning);
  }

  result = true;
  for (const file of files) {
    const fname = filenameOf(file);
    if (!hasExtension(fname)) {
      result = null;
      warning = warningAtLeastOneMissingExtension;
      break;
    }
  }

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
