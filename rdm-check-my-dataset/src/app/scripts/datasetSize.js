import { checkResult, fileSizeOf, filesOf } from './metadata.js';

const warningNoResult = "Could not be determined.";

export function checkDatasetSize(context) {
  const allFiles = filesOf(context);
  if (allFiles.length === 0) {
    const result = null;
    const message = 'No files in dataset.';
    return checkResult(result, message);
  }

  let totalSize = 0;
  const maxSize = 53687091200;
  for (const file of allFiles) {
    totalSize += fileSizeOf(file);
  }
  const result = totalSize <= maxSize;
  let warning = null;

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
