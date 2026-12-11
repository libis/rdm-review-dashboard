import { checkResult, filesOf, filePathOf } from './metadata.js';

const warningNoResult = "Could not be determined.";

function getFilenum(context) {
  return filesOf(context).length;
}

function isNumFilenameContainingCharsGreaterThanMinFilenum(context, chars, minFilenum = 1) {
  // minFilenum=1 will mean any file
  let totalNumFilesContainingChar = 0;
  const allFiles = filesOf(context);
  for (const file of allFiles) {
    const fname = filePathOf(file); // directoryLabel/filename
    for (const char of chars) {
      if (fname.includes(char)) {
        totalNumFilesContainingChar += 1;
        if (totalNumFilesContainingChar >= minFilenum) {
          return true;
        }
        break;
      }
    }
  }
  return false;
}

export function checkFolderStructure(context) {
  if (filesOf(context).length === 0) {
    const result = null;
    const message = 'No files in dataset.';
    return checkResult(result, message);
  }

  const maxFilenum = 50; // if the number of files is less than or equal to this number, the check will pass
  // if not, the check will pass if at least one file has a filename containing a slash or backslash
  const folderChars = ['/', '\\'];
  let warning = null;
  const numFiles = getFilenum(context);
  let result = numFiles <= maxFilenum;

  if (result === false) {
    result = isNumFilenameContainingCharsGreaterThanMinFilenum(context, folderChars);
  }

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
