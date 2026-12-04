export function citation(context) {
  return context.metadata?.citation ?? {};
}

export function filesOf(context) {
  return Array.isArray(context.files) ? context.files : [];
}

export function filenameOf(file) {
  return file?.dataFile?.filename ?? file?.label ?? file?.filename ?? '';
}

export function filePathOf(file) {
  const folder = file?.directoryLabel;
  return folder ? `${folder}/${filenameOf(file)}` : filenameOf(file);
}

export function fileSizeOf(file) {
  return Number(file?.dataFile?.filesize ?? file?.filesize ?? 0);
}

/**
 * @param {boolean | null} result
 * @param {string | null} [warning]
 * @returns {import('../models/issue-definition').CheckResult}
 */
export function result(result, warning = null) {
  return { result, warning };
}

/**
 * Equivalent of the Python CheckResult(result, warning, additional_info).
 * @param {boolean | null} result
 * @param {string | null} [warning]
 * @param {object} [additionalInfo]
 */
export function checkResult(result, warning = null, additionalInfo = {}) {
  return { result, warning, additionalInfo };
}
