import { checkResult, citation } from './metadata.js';

const warningNoResult = "Could not be determined.";

export function checkEmbargoDate(context) {
  let result = null;
  let warning = null;

  const accessRights = citation(context).access?.accessRights;
  const dateAvailable = citation(context).access?.dateAvailable;

  if (['open', 'restricted', 'closed'].includes(accessRights)) {
    result = true;
  } else if (accessRights === 'embargoed' && dateAvailable) {
    result = true;
  }

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
