import { checkResult } from './metadata.js';

const warningNoResult = "Could not be determined.";

export function checkLicense(context) {
  let result = null;
  let warning = null;

  const license = context.dataset?.license ?? {};

  if ('uri' in license) {
    if (license.uri !== 'https://www.kuleuven.be/rdm/en/rdr/license-selection') {
      result = true;
    } else {
      result = false;
    }
  }

  const additionalInfo = {};
  if (!result && !warning) {
    warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
