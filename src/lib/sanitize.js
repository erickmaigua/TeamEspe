/**
 * Input sanitization utilities for the ESPE Gaming Tournament platform.
 * All user-facing text is sanitized before storage to prevent injection attacks.
 */

const WHITESPACE_COLLAPSE_RE = /\s{2,}/g;
const DOC_ID_RE = /^[a-zA-Z0-9_-]+$/;
const NICK_STRIP_RE = /[^a-z0-9_]/g;

/**
 * Strip ASCII control characters (0x00-0x08, 0x0B, 0x0C, 0x0E-0x1F, 0x7F)
 * while preserving tabs, newlines, and printable characters.
 * @param {string} str
 * @returns {string}
 */
function stripControlChars(str) {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (
      (code >= 0x00 && code <= 0x08) ||
      code === 0x0b ||
      code === 0x0c ||
      (code >= 0x0e && code <= 0x1f) ||
      code === 0x7f
    ) {
      continue;
    }
    result += str[i];
  }
  return result;
}

/**
 * Sanitize a general string: trim, collapse whitespace, remove control
 * characters, and enforce a maximum length.
 * @param {string} str - Raw input string.
 * @param {number} [maxLen=200] - Maximum allowed length after sanitization.
 * @returns {string} Sanitized string.
 */
export function sanitizeString(str, maxLen = 200) {
  if (typeof str !== 'string') return '';
  return stripControlChars(str)
    .trim()
    .replace(WHITESPACE_COLLAPSE_RE, ' ')
    .slice(0, maxLen);
}

/**
 * Validate and sanitize a Firestore document ID.
 * Only alphanumeric characters, dashes, and underscores are allowed.
 * @param {string} id - Raw document ID.
 * @returns {string} The validated document ID.
 * @throws {Error} If the ID is empty or contains invalid characters.
 */
export function sanitizeDocId(id) {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new Error('El ID del documento no puede estar vacio.');
  }
  const trimmed = id.trim();
  if (!DOC_ID_RE.test(trimmed)) {
    throw new Error(
      'El ID del documento solo puede contener caracteres alfanumericos, guiones y guiones bajos.'
    );
  }
  return trimmed;
}

/**
 * Normalize a player nickname: lowercase, trim, strip everything except
 * alphanumeric characters and underscores.
 * @param {string} nick - Raw nickname.
 * @returns {string} Normalized nickname.
 */
export function normalizeNick(nick) {
  if (typeof nick !== 'string') return '';
  return nick.toLowerCase().trim().replace(NICK_STRIP_RE, '');
}
