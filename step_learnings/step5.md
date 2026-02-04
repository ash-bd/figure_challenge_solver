# Step 5 Learnings

## Challenge Type
- "Hidden DOM Challenge" - code hidden in DOM attributes
- Alternative: click element 3 times to reveal
- Radio modal with scrollable content

## Code Found
- F3XT4K

## Radio Answer
- "Option B - Correct Choice"

## Solution Methods
1. Click element with "cursor-pointer" class 3 times
2. OR search DOM for 6-char code in attributes:
```javascript
() => {
  const all = document.querySelectorAll('*');
  for (let el of all) {
    for (let attr of el.attributes) {
      if (/[A-Z0-9]{6}/.test(attr.value)) return attr.value;
    }
  }
  return null;
}
```

## Key Patterns Discovered

### Radio Button Selection
Radio buttons are implemented as `<label>` elements with custom styling, NOT native radio inputs.
To select the correct radio option:
```javascript
() => {
  const labels = document.querySelectorAll('label');
  for (let label of labels) {
    if (label.textContent.includes('Option B - Correct Choice')) {
      label.click();
      if (label.parentElement) label.parentElement.click();
      return { clicked: true };
    }
  }
  return { clicked: false };
}
```

### Popup Clearing
Hide all fixed position elements to clear popups:
```javascript
() => {
  document.querySelectorAll('*').forEach(el => {
    const style = window.getComputedStyle(el);
    if (style.position === 'fixed') {
      el.style.display = 'none';
    }
  });
  return { done: true };
}
```

### Code Submission
1. Use fill tool to enter 6-char code in textbox
2. Click "Submit Code" button

## Key Notes
- Element has counter showing clicks remaining
- Overlay Notice modal present
- Multiple popups/modals may appear simultaneously
- After selecting radio, click "Submit & Continue" to close modal
- Must hide popups before code input becomes accessible
