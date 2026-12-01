import path from 'node:path';

export const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const sanitizeFilename = (filename) => {
  const base = path.basename(String(filename || 'resume'));
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 140);
  return cleaned || 'resume';
};

export const stripControlChars = (value) =>
  String(value || '').replace(/[\u0000-\u001F\u007F]/g, '').trim();

export const normalizeSkillsList = (input) => {
  const items = Array.isArray(input)
    ? input
    : String(input || '')
        .split(',')
        .map((item) => item.trim());

  const unique = [];
  const seen = new Set();

  for (const raw of items) {
    const clean = stripControlChars(raw);
    if (clean && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      unique.push(clean);
    }
  }

  return unique;
};
