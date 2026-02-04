# Step 14 Learnings

## Challenge Types (by version)

### Version 1: Video Challenge
- Seek through video frames to find a specific frame (frame 44)
- Requires at least 3 seek operations before completing
- Seek buttons: "-10", "-1", "Frame 44", "+1", "+10"
- Counter shows: "Seek operations: X/3 required"
- Button changes from "Seek X more times" (disabled) to "Complete Challenge" (enabled)
- After completing: "Video explored! The real code is: XXXXXX"

### Version 3: Encoded Code Challenge (TRICKY!)
- Decode Base64 string: "REVDT0RFX01FXzE0"
- **HAS TWO INPUT FIELDS** - This trips up automated solvers!
  - Challenge input (6-char): For entering decoded hint
  - Main submission input (6-character): For the actual code
- Click "Reveal" button after entering something in challenge input
- Then enter actual code in the MAIN input (has "6-character" placeholder)

## CRITICAL: Multiple Input Bug
This step has TWO inputs with maxlength="6". The solver must target the correct one:
```javascript
// Target the MAIN submission input, not the challenge input
const inputs = Array.from(document.querySelectorAll('input[maxlength="6"]'));
const input = inputs.find(i => i.placeholder?.includes('6-character')) || inputs[inputs.length - 1];
```

## Code Found
- C42YN9 (codes[14] for step 14)

## Solution Steps
1. Dismiss modals/popups
2. (Optional) Fill challenge input with any 6-char value, click Reveal
3. Fill MAIN submission input (with "6-character" placeholder) with codes[14]
4. Click "Submit Code" button
