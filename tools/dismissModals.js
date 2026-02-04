/**
 * dismissModals.js
 *
 * Dismisses all popups, modals, and dark patterns on the current page.
 * Run this BEFORE entering code on each step.
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `async () => {
 *     const wait = ms => new Promise(r => setTimeout(r, ms));
 *     const click = el => { try { el.click(); } catch {} };
 *     let dismissed = 0;
 *
 *     for (let i = 0; i < 15; i++) {
 *       // Click dismiss/decline/close buttons
 *       document.querySelectorAll('button').forEach(btn => {
 *         const t = (btn.textContent || '').toLowerCase().trim();
 *         if (['dismiss', 'decline', 'no thanks', 'skip', 'cancel', 'close', 'accept', 'ok'].includes(t)) {
 *           click(btn);
 *           dismissed++;
 *         }
 *       });
 *
 *       // Click X close buttons (small elements with X or x character)
 *       document.querySelectorAll('*').forEach(el => {
 *         const t = el.textContent?.trim();
 *         if ((t === 'x' || t === 'X' || t === '×' || t === '✕') && el.offsetWidth < 50) {
 *           click(el);
 *           dismissed++;
 *         }
 *       });
 *
 *       // Click radio buttons (for modal challenges)
 *       document.querySelectorAll('input[type="radio"]').forEach(r => { click(r); dismissed++; });
 *
 *       // Click "Submit & Continue" in modals
 *       document.querySelectorAll('button').forEach(btn => {
 *         const t = (btn.textContent || '').toLowerCase();
 *         if (t.includes('submit') && t.includes('continue')) {
 *           click(btn);
 *           dismissed++;
 *         }
 *       });
 *
 *       await wait(30);
 *     }
 *
 *     // Scroll to bottom (reveals some codes)
 *     window.scrollTo(0, document.body.scrollHeight);
 *
 *     // Click reveal buttons
 *     document.querySelectorAll('button').forEach(btn => {
 *       const t = (btn.textContent || '').toLowerCase();
 *       if (t.includes('reveal')) { click(btn); dismissed++; }
 *     });
 *
 *     // Click tab buttons (for multi-tab challenges)
 *     document.querySelectorAll('button').forEach(btn => {
 *       const t = (btn.textContent || '').toLowerCase().trim();
 *       if (/^tab\\s*\\d$/i.test(t)) { click(btn); dismissed++; }
 *     });
 *
 *     return { dismissed };
 *   }`
 * })
 *
 * RETURNS:
 * { dismissed: 12 } // Number of elements interacted with
 *
 * NOTES:
 * - Run multiple times if needed (modals can spawn more modals)
 * - Some challenges need scroll to reveal content
 * - Radio buttons auto-clicked (any answer works for progress)
 */

// Inline version for copy-paste:
async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const click = el => { try { el.click(); } catch {} };
  let dismissed = 0;

  for (let i = 0; i < 15; i++) {
    document.querySelectorAll('button').forEach(btn => {
      const t = (btn.textContent || '').toLowerCase().trim();
      if (['dismiss', 'decline', 'no thanks', 'skip', 'cancel', 'close', 'accept', 'ok'].includes(t)) {
        click(btn);
        dismissed++;
      }
    });

    document.querySelectorAll('*').forEach(el => {
      const t = el.textContent?.trim();
      if ((t === 'x' || t === 'X' || t === '×' || t === '✕') && el.offsetWidth < 50) {
        click(el);
        dismissed++;
      }
    });

    document.querySelectorAll('input[type="radio"]').forEach(r => { click(r); dismissed++; });

    document.querySelectorAll('button').forEach(btn => {
      const t = (btn.textContent || '').toLowerCase();
      if (t.includes('submit') && t.includes('continue')) {
        click(btn);
        dismissed++;
      }
    });

    await wait(30);
  }

  window.scrollTo(0, document.body.scrollHeight);

  document.querySelectorAll('button').forEach(btn => {
    const t = (btn.textContent || '').toLowerCase();
    if (t.includes('reveal')) { click(btn); dismissed++; }
  });

  document.querySelectorAll('button').forEach(btn => {
    const t = (btn.textContent || '').toLowerCase().trim();
    if (/^tab\s*\d$/i.test(t)) { click(btn); dismissed++; }
  });

  return { dismissed };
}
