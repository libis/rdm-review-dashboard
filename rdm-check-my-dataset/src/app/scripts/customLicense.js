import { checkResult, filesOf } from './metadata.js';

const warningNoResult = "Could not be determined.";

function countFileRestrictions(files) {
  let numRestrictedFiles = 0;
  let numNonRestrictedFiles = 0;

  for (const file of files) {
    if (file?.restricted === true) {
      numRestrictedFiles += 1;
    } else {
      numNonRestrictedFiles += 1;
    }
  }
  return [numRestrictedFiles, numNonRestrictedFiles];
}

function checkLicenceAndRestrictions(files, licenseUri, licenseName) {
  let result = null;
  let warning = null;
  let allButOneFileRestricted = false;
  let allFilesOpen = false;
  let allFilesRestricted = false;
  const [numRestrictedFiles, numNonRestrictedFiles] = countFileRestrictions(files);

  if (numNonRestrictedFiles === 1 && numRestrictedFiles === files.length - 1 && numRestrictedFiles > 0) {
    allButOneFileRestricted = true;
  }
  if (numNonRestrictedFiles === files.length) {
    allFilesOpen = true;
    allFilesRestricted = false;
  } else if (numRestrictedFiles === files.length) {
    allFilesOpen = false;
    allFilesRestricted = true;
  }

  switch (licenseUri) {
    case 'https://www.kuleuven.be/rdm/en/rdr/custom-kuleuven':
      // case custom ku leuven
      if (allButOneFileRestricted) { // all but one restricted, custom license -> ok
        result = true;
        warning = null;
      } else if (allFilesRestricted) { // all restricted -> readme?
        result = null;
        warning = 'All files are restricted, possibly including the README file.';
      } else { // more than 1 files open or all files open -> no warning, no result
        result = null;
        warning = null;
      }
      break;
    default:
      if (allButOneFileRestricted) {
        result = null;
        warning = `All files except one is restricted,\n but licence is ${licenseName}. Custom KU Leuven Licence must be chosen.`;
      } else if (allFilesRestricted) {
        result = null;
        warning = `All are restricted,\n but licence is ${licenseName}. Custom KU Leuven Licence must be chosen. \n README file possibly restricted.`;
      } else { // more than 1 files or all files open -> no warning, no result
        result = true;
        warning = null;
      }
  }
  return [result, warning];
}

export function checkCustomLicense(context) {
  const licenseUri = context.dataset?.license?.uri;
  const licenseName = context.dataset?.license?.name ?? 'None'; // Python prints None as "None"
  let [result, warning] = checkLicenceAndRestrictions(filesOf(context), licenseUri, licenseName);

  const additionalInfo = {};
  if (!result && !warning) {
    warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
