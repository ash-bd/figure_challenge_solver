/**
 * fillCodeInput.js
 *
 * Fills the 6-character code input with React-compatible state updates.
 * Uses property descriptor setter to properly trigger React's onChange.
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `(code) => {
 *     const input = document.querySelector('input[maxlength="6"]');
 *     if (!input) return { error: 'No code input found' };
 *
 *     input.scrollIntoView({ block: 'center' });
 *
 *     // React-compatible value setting
 *     const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
 *     if (setter) {
 *       setter.call(input, code);
 *     } else {
 *       input.value = code;
 *     }
 *
 *     // Dispatch events to trigger React state
 *     input.dispatchEvent(new Event('input', { bubbles: true }));
 *     input.dispatchEvent(new Event('change', { bubbles: true }));
 *     input.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
 *
 *     return { success: true, value: input.value };
 *   }`,
 *   args: [{ uid: "not_used" }]  // Pass code as string in function body
 * })
 *
 * ALTERNATIVE - Direct call with code:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `() => {
 *     const code = 'ABCD12';  // <-- Replace with actual code
 *     const input = document.querySelector('input[maxlength="6"]');
 *     if (!input) return { error: 'No code input found' };
 *     input.scrollIntoView({ block: 'center' });
 *     const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
 *     if (setter) setter.call(input, code);
 *     else input.value = code;
 *     input.dispatchEvent(new Event('input', { bubbles: true }));
 *     input.dispatchEvent(new Event('change', { bubbles: true }));
 *     return { success: true, value: input.value };
 *   }`
 * })
 *
 * RETURNS:
 * { success: true, value: "ABCD12" }
 *
 * NOTES:
 * - Input has maxlength="6" attribute
 * - Must use property descriptor setter for React controlled inputs
 * - Dispatching 'input' event is critical for React to detect change
 */

// Inline version (replace CODE_HERE with actual code):
// NOTE: Some steps have multiple inputs - we target the main submission input
() => {
  const code = 'CODE_HERE';
  const inputs = Array.from(document.querySelectorAll('input[maxlength="6"]'));
  // Prefer input with "6-character" placeholder (main submission input)
  const input = inputs.find(i => i.placeholder?.includes('6-character')) || inputs[inputs.length - 1];
  if (!input) return { error: 'No code input found' };

  input.scrollIntoView({ block: 'center' });

  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  if (setter) {
    setter.call(input, code);
  } else {
    input.value = code;
  }

  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));

  return { success: true, value: input.value, inputCount: inputs.length };
}
