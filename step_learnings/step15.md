# Step 15 Learnings

## Challenge Type
- "Split Parts Challenge" (version=1)
- Find and click 2 scattered code parts on the page
- Parts are in clickable divs with `cursor-pointer` class and high z-index

## Split Parts Pattern
- Parts display: "Part 1: XX" and "Part 2: YY" at top
- Parts are scattered as clickable elements on the page
- Look for SPAN elements with text like "3V", "Z7" inside cursor-pointer parent divs
- Click parent div to register the part as found
- After clicking all parts: "All parts found! The code is: XXXXXX"

## JavaScript to Find and Click Parts
```javascript
const allElements = document.querySelectorAll('*');
allElements.forEach(el => {
  const text = el.textContent.trim();
  if (el.children.length === 0 && (text === 'PART1' || text === 'PART2')) {
    const parent = el.parentElement;
    if (parent && parent.classList.contains('cursor-pointer')) {
      parent.click();
    }
  }
});
```

## Code Found
- RYBWUN (revealed after clicking both parts)

## Radio Modal
- Has radio modal with "Option D - Correct Choice"
- Radio buttons are BUTTON elements with role="radio"
- Click the correct radio, then click modal Submit button

## JavaScript to Select Radio
```javascript
const allDivs = document.querySelectorAll('div');
allDivs.forEach(div => {
  if (div.textContent.trim() === 'Option D - Correct Choice') {
    const parent = div.closest('div');
    const radio = parent.querySelector('[role="radio"]');
    if (radio) radio.click();
  }
});
```

## Popup Clearing
- Hide popups with style.display = 'none' (not el.remove())
- Target fixed/absolute positioned elements with high z-index

## Completion
- Enter code "RYBWUN" in textbox
- Click "Submit Code" button
- Successfully navigates to Step 16
