# Step 9 Learnings

## Challenge Type
- "Hover Challenge" - Hover over a box for at least 1 second to reveal code

## Code Found
- BBXVM3

## Radio Answer
- "Option B - Correct Choice"

## Key Patterns

### Hover Challenge
1. The hover element contains text "Hover here to reveal code"
2. Need to dispatch mouseenter/mouseover events via JavaScript
3. Wait at least 1 second after hover for code to appear
4. Code replaces the "Hover here to reveal code" text

### JavaScript for Hover
```javascript
// Find and hover over the element
const hoverBox = Array.from(document.querySelectorAll('*')).find(el =>
  el.textContent === 'Hover here to reveal code' && el.tagName !== 'SCRIPT'
);
if (hoverBox) {
  hoverBox.dispatchEvent(new MouseEvent('mouseenter', { view: window, bubbles: true, cancelable: true }));
  hoverBox.dispatchEvent(new MouseEvent('mouseover', { view: window, bubbles: true, cancelable: true }));
}
```

### Radio Modal
- Radix UI radio components
- Click on the radio with "Option B - Correct Choice" text
- Use JavaScript to click the input element:
```javascript
const labels = document.querySelectorAll('label');
for (const label of labels) {
  if (label.textContent.includes('Option B - Correct Choice')) {
    const input = label.querySelector('input[type="radio"]') || label.previousElementSibling;
    if (input) input.click();
  }
}
```
- After selecting, "Submit & Continue" button becomes enabled

### Popup Hiding
- Multiple fixed/absolute positioned popups
- Hide with style.display = 'none' (never use el.remove())
```javascript
document.querySelectorAll('*').forEach(el => {
  const style = window.getComputedStyle(el);
  if (style.position === 'fixed' || style.position === 'absolute') {
    if (el.textContent.match(/Modal|Select an Option|popup|newsletter|Notice|Limited time|Subscribe/i)) {
      el.style.display = 'none';
    }
  }
});
```

## Completion Steps
1. Hide popups with display:none
2. Select "Option B - Correct Choice" radio via JavaScript click
3. Click "Submit & Continue" on radio modal
4. Dispatch hover events on the hover box element
5. Wait 1+ second for code to reveal
6. Use fill tool to enter code "BBXVM3"
7. Click "Submit Code" button
