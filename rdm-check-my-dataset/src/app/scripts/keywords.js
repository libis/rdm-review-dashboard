import { checkResult, citation } from './metadata.js';

const warningNoResult = "Could not be determined.";

function containsChars(s, chars) {
  for (const char of chars) {
    if (s.includes(char)) {
      return true;
    }
  }
  return false;
}

export function checkKeywords(context) {
  let result = null;
  let warning = null;

  const keywords = citation(context).keyword ?? [];

  const found = [];
  for (const keyword of keywords) {
    if (containsChars(keyword?.keywordValue ?? '', [',', ';'])) {
      found.push(keyword.keywordValue);
    }
  }

  if (found.length > 0) {
    warning = 'The following keywords contain comma or semi-colon: \n' + found.join('\n ');
  }
  if (!warning && keywords.length === 0) {
    warning = 'There are no keywords.';
  }
  if (warning==null && keywords.length > 0) {
    result = true;
  }

  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    additionalInfo.no_result = true;
  }

  return checkResult(result, warning, additionalInfo);
}
