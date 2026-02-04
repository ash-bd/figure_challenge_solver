/**
 * solveStep.js
 *
 * Combined tool that solves a single step in one execution.
 * Dismisses modals, enters code, clicks submit - all in one call.
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `async (code) => {
 *     const wait = ms => new Promise(r => setTimeout(r, ms));
 *     const click = el => { try { el.click(); } catch {} };
 *
 *     // 1. Dismiss all modals (3 rounds)
 *     for (let round = 0; round < 3; round++) {
 *       for (let i = 0; i < 5; i++) {
 *         document.querySelectorAll('button').forEach(btn => {
 *           const t = (btn.textContent || '').toLowerCase().trim();
 *           if (['dismiss', 'decline', 'no thanks', 'skip', 'cancel', 'close', 'accept', 'ok'].includes(t)) click(btn);
 *         });
 *         document.querySelectorAll('*').forEach(el => {
 *           const t = el.textContent?.trim();
 *           if ((t === 'x' || t === 'X' || t === '×' || t === '✕') && el.offsetWidth < 50) click(el);
 *         });
 *         document.querySelectorAll('input[type="radio"]').forEach(r => click(r));
 *         document.querySelectorAll('button').forEach(btn => {
 *           const t = (btn.textContent || '').toLowerCase();
 *           if (t.includes('submit') && t.includes('continue')) click(btn);
 *         });
 *         await wait(20);
 *       }
 *       await wait(50);
 *     }
 *
 *     // 2. Scroll and reveal
 *     window.scrollTo(0, document.body.scrollHeight);
 *     document.querySelectorAll('button').forEach(btn => {
 *       const t = (btn.textContent || '').toLowerCase();
 *       if (t.includes('reveal') || /^tab\\s*\\d$/i.test(t.trim())) click(btn);
 *     });
 *
 *     // 3. Fill code input (React-compatible)
 *     const input = document.querySelector('input[maxlength="6"]');
 *     if (input) {
 *       input.scrollIntoView({ block: 'center' });
 *       const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
 *       if (setter) setter.call(input, code);
 *       else input.value = code;
 *       input.dispatchEvent(new Event('input', { bubbles: true }));
 *       input.dispatchEvent(new Event('change', { bubbles: true }));
 *     }
 *
 *     // 4. Click submit
 *     await wait(50);
 *     const submitBtn = Array.from(document.querySelectorAll('button')).find(b => {
 *       const t = (b.textContent || '').toLowerCase();
 *       return t.includes('submit') && !t.includes('continue');
 *     });
 *     if (submitBtn) submitBtn.click();
 *
 *     return { success: true, code, submitted: !!submitBtn };
 *   }`,
 *   args: [{ uid: "not_used" }]  // Code passed in function
 * })
 *
 * USAGE - Replace CODE_HERE in the inline version below:
 *
 * RETURNS:
 * { success: true, code: "ABCD12", submitted: true }
 */

// Inline version - REPLACE 'CODE_HERE' with actual code:
async () => {
  const code = 'CODE_HERE';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const click = el => { try { el.click(); } catch {} };

  // 1. Dismiss all modals
  for (let round = 0; round < 3; round++) {
    for (let i = 0; i < 5; i++) {
      document.querySelectorAll('button').forEach(btn => {
        const t = (btn.textContent || '').toLowerCase().trim();
        if (['dismiss', 'decline', 'no thanks', 'skip', 'cancel', 'close', 'accept', 'ok'].includes(t)) click(btn);
      });
      document.querySelectorAll('*').forEach(el => {
        const t = el.textContent?.trim();
        if ((t === 'x' || t === 'X' || t === '×' || t === '✕') && el.offsetWidth < 50) click(el);
      });
      document.querySelectorAll('input[type="radio"]').forEach(r => click(r));
      document.querySelectorAll('button').forEach(btn => {
        const t = (btn.textContent || '').toLowerCase();
        if (t.includes('submit') && t.includes('continue')) click(btn);
      });
      await wait(20);
    }
    await wait(50);
  }

  // 2. Scroll and reveal
  window.scrollTo(0, document.body.scrollHeight);
  document.querySelectorAll('button').forEach(btn => {
    const t = (btn.textContent || '').toLowerCase();
    if (t.includes('reveal') || /^tab\s*\d$/i.test(t.trim())) click(btn);
  });

  // 3. Fill code input
  const input = document.querySelector('input[maxlength="6"]');
  if (input) {
    input.scrollIntoView({ block: 'center' });
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    if (setter) setter.call(input, code);
    else input.value = code;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 4. Click submit
  await wait(50);
  const submitBtn = Array.from(document.querySelectorAll('button')).find(b => {
    const t = (b.textContent || '').toLowerCase();
    return t.includes('submit') && !t.includes('continue');
  });
  if (submitBtn) submitBtn.click();

  return { success: true, code, submitted: !!submitBtn };
}
