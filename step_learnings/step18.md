# Step 18 Learnings

## Challenge Type
- "Sequence Challenge" - requires 4 actions in sequence to reveal code
- Actions: click button, hover area, type text, scroll box

## Solution Pattern
1. **Click Button**: Click the "Click Me" button
   - Use JavaScript: `document.querySelector('button').click()` or find by text

2. **Hover Area**: Hover over the violet-colored hover area
   - Dispatch mouseenter/mouseover events: `el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }))`

3. **Type Text**: Type into the textbox with placeholder "Click/type here"
   - Use fill tool or JS: `input.value = 'test'; input.dispatchEvent(new Event('input', { bubbles: true }))`

4. **Scroll Box**: Scroll the overflow-y-scroll box containing "Scroll inside this box"
   - Find element with `overflow-y: scroll` and scrollHeight > clientHeight
   - Set `scrollTop = scrollHeight` and dispatch scroll event

5. After all 4 actions show checkmarks (4/4), click "Complete (4/4)" button
6. This reveals the code

## Radio Modal
- Has "Please Select an Option" modal
- Correct answer: "Option C - Correct Choice"
- Radio buttons are `<button role="radio">` elements (not standard inputs)
- Select by finding label container and clicking the button inside
- After selection, click "Submit & Continue"

## Code Found
- SYGD22

## Key Techniques
- Use JavaScript to trigger events: click(), mouseenter, input, scroll
- Sequence actions can be done via JS in one script
- Hide popups with `el.style.display = 'none'` (not el.remove())
- Radio buttons in this challenge use custom button-based radios with role="radio"

## Order of Operations
1. Complete 4 sequence actions (can be done via JS all at once)
2. Click "Complete (4/4)" button to reveal code
3. Handle radio modal (select correct option, submit)
4. Enter revealed code in final input
5. Click "Submit Code"
