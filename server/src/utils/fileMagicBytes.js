import path from 'node:path';

const PDF_SIGNATURE = Buffer.from('%PDF-', 'ascii');
const ZIP_LOCAL_HEADER = Buffer.from([0x50, 0x4b, 0x03, 0x04]); // PK\x03\x04
const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_DIR_SIGNATURE = 0x02014b50;

/**
 * Extracts entry file names from a ZIP buffer by walking the Central Directory.
 * Returns null if the buffer is not a structurally valid ZIP archive.
 */
const extractZipEntryNames = (buffer) => {
  if (!Buffer.isBuffer(buffer) || buffer.length < 22) return null;

  const minOffset = Math.max(0, buffer.length - 65557);
  let eocdOffset = -1;

  for (let i = buffer.length - 22; i >= minOffset; i -= 1) {
    if (buffer.readUInt32LE(i) === EOCD_SIGNATURE) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset === -1) return null;

  const totalEntries = buffer.readUInt16LE(eocdOffset + 10);
  const centralDirSize = buffer.readUInt32LE(eocdOffset + 12);
  const centralDirOffset = buffer.readUInt32LE(eocdOffset + 16);

  if (
    centralDirOffset + centralDirSize > eocdOffset ||
    centralDirOffset < 0
  ) {
    return null;
  }

  const names = new Set();
  let cursor = centralDirOffset;

  for (let idx = 0; idx < totalEntries; idx += 1) {
    if (cursor + 46 > buffer.length) return null;
    if (buffer.readUInt32LE(cursor) !== CENTRAL_DIR_SIGNATURE) return null;

    const nameLength = buffer.readUInt16LE(cursor + 28);
    const extraLength = buffer.readUInt16LE(cursor + 30);
    const commentLength = buffer.readUInt16LE(cursor + 32);

    const nameStart = cursor + 46;
    const nameEnd = nameStart + nameLength;
    if (nameEnd > buffer.length) return null;

    names.add(buffer.subarray(nameStart, nameEnd).toString('utf8'));
    cursor = nameEnd + extraLength + commentLength;
  }

  return names;
};

/**
 * Validates that an uploaded resume buffer matches genuine PDF or DOCX binary signatures.
 * @returns {{ valid: boolean, detectedType: 'pdf' | 'docx' | null, reason?: string }}
 */
export const validateResumeMagicBytes = (buffer, originalFilename, mimeType) => {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    return { valid: false, detectedType: null, reason: 'Uploaded file is empty.' };
  }

  const ext = path.extname(originalFilename || '').toLowerCase();

  if (ext === '.pdf' && mimeType === 'application/pdf') {
    const isPdf = buffer.length >= 5 && buffer.subarray(0, 5).equals(PDF_SIGNATURE);
    return isPdf
      ? { valid: true, detectedType: 'pdf' }
      : { valid: false, detectedType: null, reason: 'File signature does not match a valid PDF document.' };
  }

  if (
    ext === '.docx' &&
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    if (buffer.length < 30 || !buffer.subarray(0, 4).equals(ZIP_LOCAL_HEADER)) {
      return { valid: false, detectedType: null, reason: 'File signature does not match a valid DOCX archive.' };
    }

    const entries = extractZipEntryNames(buffer);
    if (!entries || !entries.has('[Content_Types].xml') || !entries.has('word/document.xml')) {
      return {
        valid: false,
        detectedType: null,
        reason: 'Archive is missing required DOCX document entries.',
      };
    }

    return { valid: true, detectedType: 'docx' };
  }

  return {
    valid: false,
    detectedType: null,
    reason: 'Unsupported file format. Only PDF and DOCX files are accepted.',
  };
};
