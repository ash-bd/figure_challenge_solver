# Step 29 Learnings

## Challenge Type
- "Puzzle Challenge" - Math problem solving
- Math problem: 19 + 19 = 38
- Has radio modal with "Option B - Correct Choice"

## Code Found
- UHRFME (dynamic per session)

## Radio Answer
- "Option B - Correct Choice"

## Solution Steps
1. Solve math puzzle (19 + 19 = 38)
   - Use native input value setter for React inputs:
   ```javascript
   const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
   nativeInputValueSetter.call(input, '38');
   input.dispatchEvent(new Event('input', { bubbles: true }));
   input.dispatchEvent(new Event('change', { bubbles: true }));
   ```
2. Click "Solve" button to reveal code
3. Handle radio modal:
   - Find radio with `[role="radio"]` and click the one with "Option B - Correct Choice" label
   - Click Submit on modal (button becomes enabled after selection)
4. Hide popups with `style.display = 'none'` for fixed position elements
5. Enter revealed code (UHRFME) using fill tool
6. Click "Submit Code" button

## Key Patterns
- Math puzzle requires proper React state update using native setter
- Radix UI radio buttons - use `[role="radio"]` selector and click()
- Radio modal Submit button enables after correct selection
- Code is revealed after puzzle is solved correctly
- Multiple popups need to be hidden (use display:none on fixed elements)
