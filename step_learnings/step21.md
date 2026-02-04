# Step 21 Learnings

## Challenge Type
- "Shadow DOM Challenge" (NOT WebSocket - that's Step 22)
- Navigate through 3 nested layers by clicking
- Not actual Shadow DOM - uses clickable div containers with cursor-pointer class

## Solution Pattern
1. Find and click divs containing "Shadow Level X" text with cursor-pointer class
2. Click Level 1, then Level 2 (appears inside), then Level 3 (appears inside Level 2)
3. Counter shows progress: "Levels revealed: X/3"
4. After clicking all 3 levels, "Reveal Code" button becomes enabled
5. Click "Reveal Code" to display the code
6. Enter code and submit

## JavaScript to click shadow levels
```javascript
// Click on Shadow Level X (replace X with 1, 2, or 3)
const shadowLevel = Array.from(document.querySelectorAll('div')).find(el => {
  const className = el.className || '';
  const text = el.textContent || '';
  return className.includes('cursor-pointer') &&
         text.includes('Shadow Level X') &&
         !text.includes('\u2713');  // Check mark character
});
if (shadowLevel) shadowLevel.click();
```

## Code Found
- 6WMMNM

## Radio Answer
- "Option B - Correct Choice" (if radio modal appears)

## Notes
- The "shadow" layers are simulated with nested divs, not actual Shadow DOM
- Each level is nested inside the previous one
- Has many distractor buttons and popups
- Hide popups with style.display = 'none' if blocking
