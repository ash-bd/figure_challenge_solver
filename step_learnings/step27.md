# Step 27 Learnings

## Challenge Type
- "Multi-Tab Challenge"
- Visit all 3 tabs by clicking each button

## Pattern
1. First hide popups/overlays with JavaScript: `el.style.display = 'none'` (NOT el.remove())
2. Click Tab 1, Tab 2, Tab 3 buttons sequentially
3. Each tab shows partial code pieces (which are decoys)
4. After visiting all 3 tabs (counter shows 3/3), a "Reveal Code" button appears
5. Click "Reveal Code" button to get the actual code
6. Enter code and submit

## Code Found
- TGHSQ9

## Radio Answer
- "Option D - Correct Choice" (radio modal may appear but wasn't needed after popup hiding)

## Key Learnings
- Tab buttons only register clicks when popups are hidden
- The partial codes shown on tabs are decoys - the REAL code is revealed after clicking "Reveal Code"
- Must hide popups FIRST before clicking tabs, otherwise clicks don't register
