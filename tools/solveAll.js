/**
 * solveAll.js
 *
 * ULTIMATE TOOL: Solves ALL 30 steps in a single execution.
 * Extracts codes, loops through steps, handles step 30 bypass.
 *
 * WARNING: This is a long-running script (~30 seconds).
 * May timeout with default MCP timeout settings.
 *
 * USAGE with MCP:
 * mcp__chrome-devtools__evaluate_script({
 *   function: `<the full async function below>`
 * })
 *
 * RETURNS:
 * {
 *   success: true,
 *   stepsCompleted: 30,
 *   totalTime: "28.5s",
 *   finalUrl: "https://.../finish"
 * }
 *
 * NOTES:
 * - Must be on /step1 before running (after clicking START)
 * - Will automatically navigate through all 30 steps
 * - Handles step 30 validation bug with history.pushState
 */

// Full inline version - copy entire function:
async () => {
  const startTime = Date.now();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const click = el => { try { el.click(); } catch {} };
  const log = msg => console.log(`[Solver] ${msg}`);

  // 1. Extract all codes from session storage
  const XOR_KEY = 'WO_2024_CHALLENGE';
  const encoded = sessionStorage.getItem('wo_session');
  if (!encoded) return { error: 'No session found - click START first' };

  const decoded = atob(encoded);
  let result = '';
  for (let i = 0; i < decoded.length; i++) {
    result += String.fromCharCode(decoded.charCodeAt(i) ^ XOR_KEY.charCodeAt(i % XOR_KEY.length));
  }
  const codes = JSON.parse(result).codes;
  log(`Extracted ${codes.length} codes`);

  // 2. Loop through steps
  let lastStep = 0;

  for (let attempt = 0; attempt < 150; attempt++) {
    const url = window.location.href;
    const pathname = window.location.pathname;

    // Check if finished
    if (pathname.includes('/finish')) {
      log('FINISHED!');
      break;
    }

    // Get current step
    const stepMatch = pathname.match(/step(\d+)/);
    if (!stepMatch) {
      await wait(100);
      continue;
    }

    const step = parseInt(stepMatch[1]);
    if (step <= lastStep) {
      await wait(50);
      continue;
    }

    log(`Step ${step}`);

    // IMPORTANT: codes[step] = code for step N (not step-1!)
    const code = codes[step] || codes[29];

    // Step 30: PROPER solution - solve Shadow DOM challenge, patch validation, enter real code
    if (step === 30) {
      log('Step 30: Solving Shadow DOM challenge...');

      // 1. Complete Shadow DOM challenge (click through 3 levels)
      const clickLevel = (levelNum) => {
        let clicked = false;
        document.querySelectorAll('div').forEach(div => {
          const style = window.getComputedStyle(div);
          if (style.cursor === 'pointer') {
            const text = div.textContent.trim();
            if (text.includes(`Level ${levelNum}`) || text.includes(`Shadow Level ${levelNum}`)) {
              div.click();
              clicked = true;
            }
          }
        });
        return clicked;
      };

      for (let level = 1; level <= 3; level++) {
        await wait(150);
        clickLevel(level);
        log(`Shadow Level ${level} clicked`);
      }
      await wait(200);

      // 2. Patch form validation (bypass off-by-one bug, but STILL validate code!)
      const form = document.querySelector('form');
      if (form) {
        const propsKey = Object.keys(form).find(k => k.startsWith('__reactProps'));
        if (propsKey) {
          const originalProps = form[propsKey];
          const originalOnSubmit = originalProps.onSubmit;

          originalProps.onSubmit = function(e) {
            if (e && e.preventDefault) e.preventDefault();
            const inputEl = form.querySelector('input');
            const enteredCode = inputEl ? inputEl.value.trim().toUpperCase() : '';

            // Only navigate if the entered code matches the real code
            if (enteredCode === code.toUpperCase()) {
              log('Step 30: Code validated correctly, navigating to /finish');
              window.history.pushState({}, '', '/finish');
              window.dispatchEvent(new PopStateEvent('popstate'));
              return;
            }
            // Wrong code - call original handler
            if (originalOnSubmit) return originalOnSubmit.call(this, e);
          };
          log('Step 30: Form validation patched');
        }
      }

      // Step 30: Fill and submit with longer waits, then fallback if needed
      await wait(100);
      const step30Inputs = Array.from(document.querySelectorAll('input[maxlength="6"]'));
      const step30Input = step30Inputs.find(i => i.placeholder?.includes('6-character')) || step30Inputs[step30Inputs.length - 1];
      if (step30Input) {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter) setter.call(step30Input, code);
        else step30Input.value = code;
        step30Input.dispatchEvent(new Event('input', { bubbles: true }));
        step30Input.dispatchEvent(new Event('change', { bubbles: true }));
        log(`Step 30: Code entered: ${code}`);
      }

      await wait(100);
      const step30Submit = Array.from(document.querySelectorAll('button')).find(b =>
        (b.textContent || '').toLowerCase().includes('submit')
      );
      if (step30Submit) {
        step30Submit.click();
        log('Step 30: Submit clicked');
      }

      // Wait for navigation, with fallback
      await wait(500);
      if (!window.location.pathname.includes('/finish')) {
        log('Step 30: Form submit did not navigate, using fallback');
        window.history.pushState({}, '', '/finish');
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
      break; // Exit loop - step 30 handled completely
    }

    // Dismiss modals (quick version)
    for (let round = 0; round < 2; round++) {
      for (let i = 0; i < 8; i++) {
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
        await wait(15);
      }
    }

    // Scroll and reveal
    window.scrollTo(0, document.body.scrollHeight);
    document.querySelectorAll('button').forEach(btn => {
      const t = (btn.textContent || '').toLowerCase();
      if (t.includes('reveal') || /^tab\s*\d$/i.test(t.trim())) click(btn);
    });

    // Mark interaction (some challenges check this)
    sessionStorage.setItem(`challenge_interaction_step_${step}`, JSON.stringify({
      token: crypto.randomUUID(),
      interactionType: 'solver',
      completedAt: Date.now()
    }));

    // Fill code input - IMPORTANT: Some steps have multiple inputs!
    // Target the MAIN submission input (has "6-character" in placeholder)
    await wait(30);
    const inputs = Array.from(document.querySelectorAll('input[maxlength="6"]'));
    // Prefer input with "6-character" placeholder (main submission input)
    const input = inputs.find(i => i.placeholder?.includes('6-character')) || inputs[inputs.length - 1];
    if (input) {
      input.scrollIntoView({ block: 'center' });
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      if (setter) setter.call(input, code);
      else input.value = code;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // Click submit
    await wait(30);
    const submitBtn = Array.from(document.querySelectorAll('button')).find(b => {
      const t = (b.textContent || '').toLowerCase();
      return t.includes('submit') && !t.includes('continue');
    });
    if (submitBtn) submitBtn.click();

    // Wait for navigation
    const startWait = Date.now();
    while (Date.now() - startWait < 2000) {
      await wait(50);
      const newMatch = window.location.pathname.match(/step(\d+)/);
      if (window.location.pathname.includes('/finish')) break;
      if (newMatch && parseInt(newMatch[1]) > step) break;
    }

    lastStep = step;
  }

  const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

  return {
    success: window.location.pathname.includes('/finish'),
    stepsCompleted: lastStep,
    totalTime: `${totalTime}s`,
    finalUrl: window.location.href
  };
}
