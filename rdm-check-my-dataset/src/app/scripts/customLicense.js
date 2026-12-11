import { checkResult, filesOf } from './metadata.js';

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
  let atLeastOneRestrictedAndExactlyOneOpen = false;
  let allFilesOpen = false;
  let allFilesRestricted = false;
  const [numRestrictedFiles, numNonRestrictedFiles] = countFileRestrictions(files);

  if (numNonRestrictedFiles === 1 && numRestrictedFiles === files.length - 1 && numRestrictedFiles > 0) {
    atLeastOneRestrictedAndExactlyOneOpen = true;
  } // exactly one non-restricted & rest of the files restricted & at least one restricted
  
  if (numNonRestrictedFiles === files.length) { // all open
    allFilesOpen = true; 
    allFilesRestricted = false;
  } else if (numRestrictedFiles === files.length) { // All restricted
    allFilesOpen = false;
    allFilesRestricted = true;
  }

  switch (licenseUri) {
    case 'https://www.kuleuven.be/rdm/en/rdr/custom-kuleuven':
      // case custom ku leuven
      if (atLeastOneRestrictedAndExactlyOneOpen) { // all but one restricted & custom license -> result true, no warning
        result = true;
        warning = null;
      } else if (allFilesRestricted) { // all restricted -> warning: "README?", no result
        result = null;
        warning = 'All files are restricted, possibly including the README file.';
      } else if (allFilesOpen) { // all files open -> warning "Custom KU Leuven Chosen", no result
        result = null;
        warning = "If the license option \"Custom KU Leuven\" is selected, all files (except the README file) must be restricted or closed";
      } else {  // all remaining cases -> no warning, no result
        result = null;
        warning = null;
      }
      break;
    default: // case other licences
      if (atLeastOneRestrictedAndExactlyOneOpen) {
        result = null;
        warning = `All files except one is restricted,\n but licence is ${licenseName}. Custom KU Leuven Licence must be chosen.`;
      } else if (allFilesRestricted) {
        result = null;
        warning = `All files are restricted,\n but licence is ${licenseName}. Custom KU Leuven Licence must be chosen. \n README file possibly restricted.`;
      } else if (allFilesOpen) { // all files open -> no warning, result true
        result = true;
        warning = null;
      } else { // all remaining cases  -> no warning, result true
          result = true;
          warning = null;

      }
  }
  return [result, warning];
}

export function checkCustomLicense(context) {
  const licenseUri = context.license?.uri;
  const licenseName = context.license?.name ?? 'None'; // Python prints None as "None"
  let [result, warning] = checkLicenceAndRestrictions(filesOf(context), licenseUri, licenseName);

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
