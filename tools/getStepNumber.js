/**
 * getStepNumber.js
 *
 * Gets the current step number from the URL.
 * Used to verify navigation and track progress.
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `() => {
 *     const url = window.location.href;
 *     const pathname = window.location.pathname;
 *
 *     if (pathname.includes('/finish')) {
 *       return { step: 'finish', completed: true, url };
 *     }
 *
 *     const match = pathname.match(/step(\\d+)/);
 *     if (match) {
 *       return { step: parseInt(match[1]), completed: false, url };
 *     }
 *
 *     if (pathname === '/' || pathname === '') {
 *       return { step: 'home', completed: false, url };
 *     }
 *
 *     return { step: 'unknown', completed: false, url };
 *   }`
 * })
 *
 * RETURNS:
 * { step: 5, completed: false, url: "https://...?version=123" }
 * OR
 * { step: 'finish', completed: true, url: "https://.../finish" }
 *
 * NOTES:
 * - step is integer 1-30, 'home', 'finish', or 'unknown'
 * - completed is true only when at /finish
 */

// Inline version:
() => {
  const url = window.location.href;
  const pathname = window.location.pathname;

  if (pathname.includes('/finish')) {
    return { step: 'finish', completed: true, url };
  }

  const match = pathname.match(/step(\d+)/);
  if (match) {
    return { step: parseInt(match[1]), completed: false, url };
  }

  if (pathname === '/' || pathname === '') {
    return { step: 'home', completed: false, url };
  }

  return { step: 'unknown', completed: false, url };
}
