# Step 19 Learnings

## Challenge Type
- "Puzzle Challenge"
- Math: 29 + 9 = 38

## Code Found
- Code is dynamically generated per session (e.g., 66FW59)
- NOT static - must solve puzzle to get actual code

## Radio Answer
- "Option D - Correct Choice"

## Solution Pattern
1. Math puzzle requires React state update:
   - Use `_valueTracker` reset pattern for React input
   - Set value with native setter, dispatch input event
   - Click Solve button to reveal code

2. Radio modal may appear first
   - Click "Option D - Correct Choice" radio button
   - Click "Submit & Continue" button

3. Hide popups with display:none (not remove())

4. Enter revealed code in code input
5. Click "Submit Code" button

## Critical Pattern for Puzzle Solve
```javascript
const input = document.querySelector('input[type="number"]');
const tracker = input._valueTracker;
if (tracker) tracker.setValue('');
const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
nativeSetter.call(input, '38');
input.dispatchEvent(new Event('input', { bubbles: true }));
// Then click Solve button
```
