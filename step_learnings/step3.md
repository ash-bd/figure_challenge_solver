# Step 3 Learnings

## Challenge Type
- "Scroll to Reveal" - scroll 500px to reveal the code
- Also has "Delayed Reveal" elements that load at different times

## Code Found
- ND84T3

## Solution Pattern
1. Code is already visible if scrolled enough (1813px was shown)
2. Hide popups using `style.display = 'none'` (NOT el.remove() - crashes React)
3. Use `fill()` tool to enter code (triggers React state properly)
4. Click "Submit Code" button

## Key Techniques
- Use Chrome DevTools `fill` tool instead of `evaluate_script` for input - it properly triggers React's state management
- Hide popups with regex pattern: `/popup|fake|Limited time|Warning|Cookie|Subscribe|newsletter|Modal|Select|Important Notice|amazing deals/i`
- The "Submit Code" button enables only after valid 6-char code is entered

## Radio Modal
- "Option D - Correct Choice" is the answer BUT can bypass entirely
- Just enter code and click Submit Code

## Popup Hiding JavaScript
```javascript
document.querySelectorAll('*').forEach(el => {
  const style = window.getComputedStyle(el);
  if (style.position === 'fixed' || style.position === 'absolute') {
    const text = el.textContent || '';
    if (text.match(/popup|fake|Limited time|Warning|Cookie|Subscribe|newsletter|Modal|Select|Important Notice|amazing deals/i)) {
      el.style.display = 'none';
    }
  }
});
```

## Successful Workflow
1. Hide popups with style.display = 'none'
2. Click on input field (uid of textbox)
3. Use `fill` tool to enter code "ND84T3"
4. Click "Submit Code" button
5. Wait for navigation to step 4
