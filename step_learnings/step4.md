# Step 4 Learnings

## Challenge Type
- "Delayed Reveal" - code appears after 6 seconds wait
- Version 1: Wait for delayed code reveal

## Code Found
- R9D98X

## Key Patterns

### 1. Delayed Code Reveal
- Code appears after 6 second wait
- Text changes from "The code will appear after waiting 6 seconds..." to "Wait complete! Code revealed: R9D98X"

### 2. Radio Modal with Custom Components
- Radio buttons are NOT native `<input type="radio">` elements
- They are BUTTON elements with `role="radio"` attribute
- Must find by iterating `[role="radio"]` elements
- Look at parent element's textContent to find the label
- Click the button to select (triggers React state change)
- Look for option containing "Correct Choice" in label text

### 3. Radio Selection JS Pattern
```javascript
const radios = document.querySelectorAll('[role="radio"]');
for (let i = 0; i < radios.length; i++) {
  const radio = radios[i];
  const parent = radio.parentElement;
  const labelText = parent?.textContent || '';
  if (labelText.includes('Correct Choice')) {
    radio.click();
    break;
  }
}
```

### 4. Submit & Continue Button
- Initially disabled until radio is selected
- Becomes enabled after clicking correct radio
- Click to dismiss modal

### 5. Popup Hiding
- Use `style.display = 'none'` (NOT el.remove() - crashes React)
- Hide fixed/absolute positioned elements with popup keywords

### 6. Code Submission
- Use MCP fill tool for textbox (triggers React state properly)
- "Submit Code" button enables when valid 6-char code entered
- Click "Submit Code" to proceed
- Wait for "Code accepted! Proceeding to step X..." message
- Auto-navigates to next step

## Step 5 Preview
- URL: step5?version=1
- Code visible: F3XT4K
- Has radio modal with "Option B - Correct Choice"
- Similar pattern to Step 4
