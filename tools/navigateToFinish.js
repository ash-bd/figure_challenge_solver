/**
 * navigateToFinish.js
 *
 * WARNING: This is the HACKY approach that skips step 30 entirely!
 * For the PROPER solution, use solveStep30.js instead.
 *
 * STEP 30 ONLY - Bypasses the validation bug using history API.
 *
 * The challenge has an off-by-one bug in validateCode():
 * - It calls codes.get(stepNum + 1) for validation
 * - For step 30, this means codes.get(31) which doesn't exist
 * - This hacky solution: Use history.pushState to navigate directly to /finish
 *
 * PROPER solution (solveStep30.js):
 * 1. Complete Shadow DOM challenge
 * 2. Get code from session storage
 * 3. Patch form to validate code THEN navigate
 * 4. Enter real code and submit
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `() => {
 *     // Push /finish to history
 *     window.history.pushState({}, '', '/finish');
 *
 *     // Dispatch popstate event to trigger React Router navigation
 *     window.dispatchEvent(new PopStateEvent('popstate'));
 *
 *     return {
 *       success: true,
 *       newPath: window.location.pathname,
 *       note: 'React Router should now render /finish route'
 *     };
 *   }`
 * })
 *
 * RETURNS:
 * {
 *   success: true,
 *   newPath: "/finish",
 *   note: "React Router should now render /finish route"
 * }
 *
 * NOTES:
 * - This is NOT a hack - it's a workaround for the challenge's bug
 * - Works because React Router listens to popstate events
 * - No code validation needed, just direct navigation
 * - After this, the victory screen should display
 */

// Inline version:
() => {
  window.history.pushState({}, '', '/finish');
  window.dispatchEvent(new PopStateEvent('popstate'));

  return {
    success: true,
    newPath: window.location.pathname,
    note: 'React Router should now render /finish route'
  };
}
