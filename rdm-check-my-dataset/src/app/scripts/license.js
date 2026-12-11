import { checkResult } from './metadata.js';

export function checkLicense(context) {
  let result = null;
  let warning = null;

  const license = context.license ?? {};
  if ('uri' in license) {
    if (license.uri !== 'https://www.kuleuven.be/rdm/en/rdr/license-selection') {
      result = true;
    } else {
      result = false;
    }
  }

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
