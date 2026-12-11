import { checkResult, citation } from './metadata.js';

const warningNoResult = "Could not be determined.";

export function checkPublication(context) {
  let result = null;
  let warning = null;

  const publications = citation(context).publication ?? [];
  for (const publication of publications) {
    if (publication?.liriasSourceID || publication?.doi) {
      result = true;
      break;
    }
  }

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    // warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
