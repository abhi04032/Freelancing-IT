import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateResumeMagicBytes } from '../src/utils/fileMagicBytes.js';

const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

/**
 * Builds a minimal syntactically valid ZIP buffer with Local File Headers,
 * Central Directory Headers, and End of Central Directory record.
 */
export const buildMockZipBuffer = (filenames) => {
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const name of filenames) {
    const nameBuf = Buffer.from(name, 'utf8');

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(nameBuf.length, 26);

    localChunks.push(localHeader, nameBuf);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt32LE(offset, 42);

    centralChunks.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length;
  }

  const centralDir = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(filenames.length, 8);
  eocd.writeUInt16LE(filenames.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);

  return Buffer.concat([...localChunks, centralDir, eocd]);
};

describe('validateResumeMagicBytes', () => {
  it('accepts valid PDF magic bytes', () => {
    const pdfBuf = Buffer.from('%PDF-1.7\n%mock-content', 'ascii');
    const result = validateResumeMagicBytes(pdfBuf, 'resume.pdf', 'application/pdf');
    assert.deepEqual(result, { valid: true, detectedType: 'pdf' });
  });

  it('rejects spoofed PDF files lacking %PDF- header', () => {
    const fakePdf = Buffer.from('MZ\x90\x00not a pdf executable', 'ascii');
    const result = validateResumeMagicBytes(fakePdf, 'malware.pdf', 'application/pdf');
    assert.equal(result.valid, false);
    assert.equal(result.detectedType, null);
  });

  it('accepts genuine DOCX archive containing [Content_Types].xml and word/document.xml', () => {
    const docxBuf = buildMockZipBuffer(['[Content_Types].xml', 'word/document.xml']);
    const result = validateResumeMagicBytes(docxBuf, 'candidate.docx', DOCX_MIME);
    assert.deepEqual(result, { valid: true, detectedType: 'docx' });
  });

  it('rejects generic ZIP archives renamed to .docx without OOXML entries', () => {
    const zipBuf = buildMockZipBuffer(['payload.exe', 'readme.txt']);
    const result = validateResumeMagicBytes(zipBuf, 'spoofed.docx', DOCX_MIME);
    assert.equal(result.valid, false);
    assert.equal(result.detectedType, null);
  });

  it('rejects unsupported extensions such as .doc', () => {
    const docBuf = Buffer.from([0xd0, 0xcf, 0x11, 0xe0]);
    const result = validateResumeMagicBytes(docBuf, 'legacy.doc', 'application/msword');
    assert.equal(result.valid, false);
  });
});
