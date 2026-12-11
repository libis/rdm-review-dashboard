import { checkResult, citation } from './metadata.js';

const warningNoResult = "Could not be determined.";

export function checkLegitimateOptOut(context) {
  let result = null;
  let warning = null;

  const accessRights = citation(context).access?.accessRights;
  const legitimateOptout = citation(context).access?.legitimateOptout;

  // open or embargoed -> check
  if (accessRights === 'open' || accessRights === 'embargoed') {
    result = true;
    warning = null;

  // restricted or closed -> check legitimate opt-out
  } else if (accessRights === 'restricted' || accessRights === 'closed') {
    // warning if legitimate opt-out not set
    if (!legitimateOptout) {
      result = null;
      warning = 'Access rights is restricted or closed, but legitimate opt-out field is missing.';
    } else {
      // warning if legitimate opt-out is "other"
      if (legitimateOptout === 'other') {
        result = null;
        warning = 'Opt-out is indicated as other.';

      // legitimate opt-out present and not "other" -> return checked, without warning
      } else {
        result = true;
        warning = null;
      }
    }
  }

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
