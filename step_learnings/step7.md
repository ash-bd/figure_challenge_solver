# Step 7 Learnings

## Challenge Type (version=1)
- "Keyboard Sequence Challenge"
- Press 3 key combinations in sequence: Control+A, Control+C, Control+V
- Progress tracked as 0/3 to 3/3

## Steps to Complete
1. Press Control+A using press_key tool
2. Press Control+C using press_key tool
3. After completing sequence, code is revealed
4. Select radio option "Option D - Correct Choice" in modal
5. Click Submit button in modal
6. Hide popups with display:none
7. Enter code and click Submit Code button
8. Use JavaScript click if direct click is blocked by popups

## Code Found
- 2SNFXB (revealed after keyboard sequence)

## Radio Answer
- "Option D - Correct Choice"

## Key Notes
- The keyboard sequence counts individual modifier key presses too (Control+Control shows first)
- Only 2 key presses needed (Control+A and Control+C completed the 3/3 count)
- Modal must be completed (radio selection + Submit) before code submission works
- Use evaluate_script to click Submit Code if popups are blocking
- Can hide overlays with display:none (safer than remove)
- Radio buttons are in a radiogroup element

## JavaScript Click Pattern (for blocked buttons)
```javascript
() => {
  const buttons = Array.from(document.querySelectorAll('button'));
  const submitBtn = buttons.find(btn => btn.textContent.trim() === 'Submit Code');
  if (submitBtn) {
    submitBtn.click();
    return 'Clicked Submit Code button';
  }
  return 'Submit Code button not found';
}
```
