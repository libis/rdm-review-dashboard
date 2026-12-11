import { checkResult, filesOf } from './metadata.js';

const warningNoFiles = 'No files in dataset.';
const maxFilenum = 1000;
const warningNoResult = "Could not be determined.";

export function checkFileCount(context) {
  const files = filesOf(context);
  if (files.length === 0) {
    const result = null;
    const warning = warningNoFiles;
    return checkResult(result, warning);
  }

  const numFiles = files.length;
  const result = numFiles <= maxFilenum;
  let warning = null;

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
