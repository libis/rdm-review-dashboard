import { checkResult, citation } from './metadata.js';

const warningNoResult = "Could not be determined.";

export function checkFormat(context) {
  let result = null;
  let warning = null;

  if ((citation(context).technicalFormat ?? '').includes('.')) {
    warning = 'Technical format might be in the wrong format';
  }

  const additionalInfo = {};
  if (!result && !warning) {
    warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
