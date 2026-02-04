/**
 * hidePopups.js
 *
 * Hides fixed/absolute positioned popups that block interaction.
 * Use this when dismissModals.js doesn't work (no close button).
 *
 * WARNING: Uses style.display = 'none', NOT el.remove() which breaks React!
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `() => {
 *     let hidden = 0;
 *
 *     document.querySelectorAll('*').forEach(el => {
 *       const style = window.getComputedStyle(el);
 *
 *       // Only target fixed/absolute positioned elements
 *       if (style.position !== 'fixed' && style.position !== 'absolute') return;
 *
 *       // Skip small elements (likely buttons, not popups)
 *       if (el.offsetWidth < 100 || el.offsetHeight < 100) return;
 *
 *       const text = (el.textContent || '').toLowerCase();
 *
 *       // Identify popup by common keywords
 *       const isPopup = [
 *         'popup', 'modal', 'overlay', 'cookie', 'consent',
 *         'newsletter', 'subscribe', 'limited time', 'offer',
 *         'warning', 'alert', 'important', 'fake', 'prize'
 *       ].some(keyword => text.includes(keyword));
 *
 *       if (isPopup) {
 *         el.style.display = 'none';
 *         hidden++;
 *       }
 *     });
 *
 *     return { hidden };
 *   }`
 * })
 *
 * RETURNS:
 * { hidden: 3 }
 *
 * NOTES:
 * - Never use el.remove() - it breaks React's virtual DOM
 * - style.display = 'none' is safe and reversible
 * - Prefer dismissModals.js (clicking close) when possible
 */

// Inline version:
() => {
  let hidden = 0;

  document.querySelectorAll('*').forEach(el => {
    const style = window.getComputedStyle(el);

    if (style.position !== 'fixed' && style.position !== 'absolute') return;
    if (el.offsetWidth < 100 || el.offsetHeight < 100) return;

    const text = (el.textContent || '').toLowerCase();

    const isPopup = [
      'popup', 'modal', 'overlay', 'cookie', 'consent',
      'newsletter', 'subscribe', 'limited time', 'offer',
      'warning', 'alert', 'important', 'fake', 'prize'
    ].some(keyword => text.includes(keyword));

    if (isPopup) {
      el.style.display = 'none';
      hidden++;
    }
  });

  return { hidden };
}
