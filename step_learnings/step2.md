# Step 2 Learnings

## Challenge Types (by version)
| Version | Type | Solution |
|---------|------|----------|
| 1 | Click to Reveal | Click "Reveal Code" button |
| 2 | Scroll to Reveal | window.scrollTo(0, 600) |

## Code Found
- 48BZ57

## Radio Answer
- "Option C - Correct Choice"

## Key Notes
- SIMPLER than Step 1 - radio modal appears but NOT required to proceed
- Just: solve challenge -> enter code -> submit
- Popups still present but less blocking

## Solution Steps (version 1)
1. Hide popups using CSS display:none (NOT el.remove())
2. Click "Reveal Code" button (uid pattern: 419_2)
3. Extract revealed code (48BZ57)
4. Fill code into textbox
5. Click "Submit Code" button
6. Navigates to Step 3

## Popup Clearing JS
```javascript
document.querySelectorAll('*').forEach(el => {
  const style = window.getComputedStyle(el);
  const text = el.textContent || '';
  if ((style.position === 'fixed' || style.position === 'absolute') &&
      (text.includes('popup') || text.includes('Cookie') || text.includes('Limited time') ||
       text.includes('Warning') || text.includes('prize') || text.includes('Modal') ||
       text.includes('Overlay') || text.includes('Select an Option'))) {
    el.style.display = 'none';
  }
});
```
