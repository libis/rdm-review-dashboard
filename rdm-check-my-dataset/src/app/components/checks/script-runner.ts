import { checkReadme } from '../../scripts/readme.js';
import { checkFileExtensions } from '../../scripts/fileExtensions.js';
import { checkKeywords } from '../../scripts/keywords.js';
import { checkLicense } from '../../scripts/license.js';
import { checkFileAccess } from '../../scripts/fileAccess.js';
import { checkOrcid } from '../../scripts/orcid.js';
import { checkPublication } from '../../scripts/publication.js';
import { checkFormat } from '../../scripts/format.js';
import { checkLegitimateOptOut } from '../../scripts/legitimateOptOut.js';
import { checkEmbargoDate } from '../../scripts/embargoDate.js';
import { checkCustomLicense } from '../../scripts/customLicense.js';
import { checkCustomTerms } from '../../scripts/customTerms.js';
import { checkFileCount } from '../../scripts/fileCount.js';
import { checkFolderStructure } from '../../scripts/folderStructure.js';
import { checkDatasetSize } from '../../scripts/datasetSize.js';
import { DatasetContext } from '../../models/dataset-context';
import { CheckResult } from '../../models/issue-definition';

type CheckFn = (context: DatasetContext) => CheckResult;

const checks: Record<string, CheckFn> = {
  readme: checkReadme,
  fileExtensions: checkFileExtensions,
  keywords: checkKeywords,
  license: checkLicense,
  fileAccess: checkFileAccess,
  orcid: checkOrcid,
  publication: checkPublication,
  format: checkFormat,
  legitimateOptOut: checkLegitimateOptOut,
  embargoDate: checkEmbargoDate,
  customLicense: checkCustomLicense,
  customTerms: checkCustomTerms,
  fileCount: checkFileCount,
  folderStructure: checkFolderStructure,
  datasetSize: checkDatasetSize,
};


export function runCheck(scriptId: string, context: DatasetContext): CheckResult | null {
  return checks[scriptId]?.(context) ?? null;
}

export function runChecks(context: DatasetContext | null): Map<string, CheckResult> | null {
  if (!context) {
    return null;
  }
  return new Map(Object.entries(checks).map(([script, run]) => [script, run(context)]));
}
