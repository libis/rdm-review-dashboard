import { checkResult, filesOf, filenameOf, fileSizeOf } from './metadata.js';

const minFilesizeInBytes = 15;
const fnameMatchesRegex = /^(?:\d+[-_])?read_?me(?:[-_][a-z0-9]+)*(?:\.(?:md|markdown|rst|txt|doc|docx|odt))?$/i;

const warningNoReadmeFound = 'There are no readme files.';
const warningGtOneReadmesFound = (numReadmes) => `There are ${numReadmes} readme files.`;

function isFilenameReadme(fname) {
  return fnameMatchesRegex.test(fname);
}

function getReadmeFiles(files) {
  const result = [];
  for (const file of files) {
    const fname = filenameOf(file);
    const fsize = fileSizeOf(file);
    const restricted = file?.restricted;
    if (isFilenameReadme(fname)) {
      result.push({
        filename: fname,
        filesize: fsize,
        restricted: restricted,
      });
    }
  }
  return result;
}

function checkReadmeFiles(readmes) {
  let result = null;
  let warning = '';

  const numReadmes = readmes.length;
  for (const file of readmes) {
    if (file.filesize < minFilesizeInBytes) {
      warning += `${file.filename} has length < ${minFilesizeInBytes} characters. \n `;
    }
  }
  if (!warning && numReadmes === 1) {
    result = true;
  }
  if (numReadmes === 0) {
    warning = warningNoReadmeFound;
  } else if (numReadmes > 1) {
    warning += warningGtOneReadmesFound(numReadmes);
  }
  return [result, warning];
}

export function checkReadme(context) {
  const readmes = getReadmeFiles(filesOf(context));
  console.log('checkReadme input', { files: context.files, readmes });

  let [result, warning] = checkReadmeFiles(readmes);
  const additionalInfo = {};
  if (result == null && (warning == null || warning === '')) {
    additionalInfo.no_result = true;
  }
  if (warning === '') {
    warning = null;
  }
  console.log('checkReadme output', { result, warning, additionalInfo });
  return checkResult(result, warning, additionalInfo);
}
