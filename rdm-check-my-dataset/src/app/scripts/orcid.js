import { checkResult, citation } from './metadata.js';

const warningNoResult = "Could not be determined.";

function containsKULeuven(affiliation) {
  const KULeuven = ['KU LEUVEN', 'UNIVERSITY OF LEUVEN', 'LEUVEN UNIVERSITY'];
  for (const s of KULeuven) {
    if (affiliation.toUpperCase().includes(s.toUpperCase())) {
      return true;
    }
  }
  return false;
}

export function checkOrcid(context) {
  let result = null;
  let warning = null;

  for (const author of citation(context).author ?? []) {
    if (containsKULeuven(author?.authorAffiliation ?? '')) {
      if ((author?.authorIdentifierScheme ?? '').toUpperCase() === 'ORCID' && author?.authorIdentifier != null) {
        result = true;
        break;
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
