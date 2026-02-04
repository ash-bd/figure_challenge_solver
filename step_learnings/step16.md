# Step 16 Learnings

## Challenge Type
- "Multi-Tab Challenge"
- Must visit all 4 tabs by clicking each button
- Each tab reveals part of a code (displayed on button after clicking)

## Solution Steps
1. Hide popups with `style.display = 'none'` (not el.remove())
2. Handle radio modal first - select "Option A - Correct Choice" and click Submit
3. Click all 4 tab buttons (Tab 1, Tab 2, Tab 3, Tab 4)
4. After visiting all tabs, click "All Tabs Visited - Reveal Code" button
5. The real code is revealed (the tab codes shown on buttons are fake/changing)
6. Enter the revealed code and click "Submit Code"

## Code Found
- W62AJK (revealed after clicking "Reveal Code" button)

## Radio Answer
- "Option A - Correct Choice"

## Key Patterns
- Tab button UIDs: 546_9, 546_10, 546_11, 546_12
- Counter shows progress (0/4 -> 4/4)
- Tab button text changes to show checkmark and fake code parts after clicking
- The codes shown on tabs are NOT the real code - must click "Reveal Code" button
- Real code is displayed after all tabs visited

## Notes
- The codes displayed on tab buttons (like "JK", "V8", etc.) are decoys that change
- Only the code revealed by the "All Tabs Visited - Reveal Code" button is valid
