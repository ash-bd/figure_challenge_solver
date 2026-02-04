/**
 * extractAllCodes.js
 *
 * Extracts all 30 challenge codes from sessionStorage using XOR decryption.
 * Run this ONCE after clicking START to get all codes upfront.
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `() => {
 *     const XOR_KEY = 'WO_2024_CHALLENGE';
 *     const encoded = sessionStorage.getItem('wo_session');
 *     if (!encoded) return { error: 'No session found - click START first' };
 *     const decoded = atob(encoded);
 *     let result = '';
 *     for (let i = 0; i < decoded.length; i++) {
 *       result += String.fromCharCode(decoded.charCodeAt(i) ^ XOR_KEY.charCodeAt(i % XOR_KEY.length));
 *     }
 *     const data = JSON.parse(result);
 *     return { codes: data.codes, count: data.codes.length };
 *   }`
 * })
 *
 * RETURNS:
 * {
 *   codes: ["F8L3MP", "4F3E5L", ...], // Array of 30 6-char codes
 *   count: 30
 * }
 *
 * NOTES:
 * - codes[0] = Step 1, codes[29] = Step 30
 * - Codes are random per session (new START = new codes)
 * - Must run AFTER clicking START (session created on start)
 */

// Inline version for copy-paste:
() => {
  const XOR_KEY = 'WO_2024_CHALLENGE';
  const encoded = sessionStorage.getItem('wo_session');
  if (!encoded) return { error: 'No session found - click START first' };
  const decoded = atob(encoded);
  let result = '';
  for (let i = 0; i < decoded.length; i++) {
    result += String.fromCharCode(decoded.charCodeAt(i) ^ XOR_KEY.charCodeAt(i % XOR_KEY.length));
  }
  const data = JSON.parse(result);
  return { codes: data.codes, count: data.codes.length };
}
