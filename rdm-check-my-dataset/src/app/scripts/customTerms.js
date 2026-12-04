import { checkResult } from './metadata.js';

const warningNoResult = "Could not be determined.";

function getWords(s) {
  return s.split(/\s+/).filter(Boolean);
}

function getNumWords(s) {
  const words = getWords(s);
  return words.length;
}

export function checkCustomTerms(context) {
  let result = null;
  let warning = null;

  const termsOfUse = context.dataset?.termsOfUse;
  const licenseUri = context.dataset?.license?.uri;
  if (licenseUri == null) {
    // license field empty -> check if custom terms set:
    if (!termsOfUse || getNumWords(termsOfUse) < 5) {
      warning = 'Terms of use not present or has less than 5 words.';
      result = null;
    } else {
      warning = 'Terms of use present. Please check the custom dataset terms.';
      result = null;
    }
  } else {
    // license field not empty -> no need to check if custom terms present.
    result = true;
  }

  const additionalInfo = {};
  if (!result && !warning) {
    warning = warningNoResult;
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
