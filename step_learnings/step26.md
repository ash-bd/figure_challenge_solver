# Step 26 Learnings

## Challenge Type
- "Sequence Challenge" - Complete 4 actions to reveal the code
- Actions: click button, hover area, type text, scroll box

## Solution Steps
1. Click the "Click Me" button (purple button with class bg-violet-500)
2. Hover over the hover area (trigger mouseenter event on div with "Hover over this area")
3. Type text in input field (use fill tool on textbox with placeholder "Click/type here")
4. Scroll the scroll box (scroll the div.h-20.overflow-y-scroll to bottom)
5. Click "Complete (4/4)" button after all actions done
6. Handle radio modal - select "Option C - Correct Choice"
7. Click Submit button in modal
8. Enter code TW2DR9 and click Submit Code

## Key Technical Details
- The click button needs a direct click
- The hover area needs mouseenter event dispatched via JavaScript
- The type text action requires using the fill tool (not just JS value assignment)
- The scroll box needs scrollTop set to scrollHeight
- Radio buttons are BUTTON elements with role="radio" - find by label text and click the button
- All 4 actions must show checkmarks before Complete button works

## Code Found
- TW2DR9

## Radio Answer
- "Option C - Correct Choice" (in modal that appears)

## Popup Handling
- Use style.display = 'none' on fixed position elements containing popup keywords
- Never use el.remove() as it can break page state

## JavaScript Patterns Used
```javascript
// Click button
document.querySelector('button.bg-violet-500').click();

// Hover area
const hoverArea = document.querySelector('div.p-3.cursor-pointer.bg-violet-100');
hoverArea.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));

// Scroll box
const scrollBox = document.querySelector('div.h-20.overflow-y-scroll');
scrollBox.scrollTop = scrollBox.scrollHeight;
scrollBox.dispatchEvent(new Event('scroll', { bubbles: true }));

// Radio selection
const radioGroup = document.querySelector('[role="radiogroup"]');
const labels = radioGroup.querySelectorAll('label');
labels.forEach(label => {
  if (label.textContent.includes('Option C - Correct Choice')) {
    const button = label.parentElement.querySelector('[role="radio"]');
    button.click();
  }
});
```
