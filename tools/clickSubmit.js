/**
 * clickSubmit.js
 *
 * Finds and clicks the "Submit Code" button.
 * Avoids decoy buttons (Next, Continue, Proceed, etc.)
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `() => {
 *     const btn = Array.from(document.querySelectorAll('button')).find(b => {
 *       const t = (b.textContent || '').toLowerCase();
 *       return t.includes('submit') && (t.includes('code') || !t.includes('continue'));
 *     });
 *
 *     if (!btn) return { error: 'No submit button found' };
 *
 *     btn.scrollIntoView({ block: 'center' });
 *     btn.click();
 *
 *     return { success: true, buttonText: btn.textContent.trim() };
 *   }`
 * })
 *
 * RETURNS:
 * { success: true, buttonText: "Submit Code" }
 *
 * NOTES:
 * - Real button contains "Submit" and often "Code"
 * - Avoid "Submit & Continue" (modal button, not form submit)
 * - Decoy buttons: "Next", "Continue", "Proceed", "Keep Going"
 * - Button may be disabled until valid code entered
 */

// Inline version:
() => {
  const btn = Array.from(document.querySelectorAll('button')).find(b => {
    const t = (b.textContent || '').toLowerCase();
    return t.includes('submit') && (t.includes('code') || !t.includes('continue'));
  });

  if (!btn) return { error: 'No submit button found' };

  btn.scrollIntoView({ block: 'center' });
  btn.click();

  return { success: true, buttonText: btn.textContent.trim() };
}
