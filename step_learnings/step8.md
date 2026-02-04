# Step 8 Learnings

## Challenge Type
- "Memory Challenge" (NOT Hover Challenge as initially documented)
- A code flashes for 1 second, then disappears
- Click "I Remember - Reveal Real Code" button to reveal the actual code

## Code Found
- 85HWA4

## Radio Answer
- "Option A - Correct Choice"

## Solution Steps
1. Click "I Remember - Reveal Real Code" button (uid pattern: button containing this text)
2. The code "85HWA4" is revealed in the DOM
3. Hide popups using: `el.style.display = 'none'` for fixed-position elements containing popup keywords
4. Click the radio option "Option A - Correct Choice" in the modal
5. Click "Submit & Continue" button in the modal
6. Enter code "85HWA4" using fill tool on the textbox
7. Click "Submit Code" button

## Key Notes
- Long scrollable section with 100 filler sections
- Multiple popup types present (Cookie Consent, Warning, Subscribe, Important Notice, Modal Dialog)
- Radio modal requires selecting correct option before "Submit & Continue" is enabled
- The radio elements are implemented as `<label>` elements, not `<input type="radio">`
- Click the label directly to select the radio option
- Use `display: none` to hide popups (NOT el.remove() as that breaks React state)
- Code submission automatically navigates to next step after acceptance
