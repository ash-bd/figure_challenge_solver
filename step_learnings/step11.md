# Step 11 Learnings

## Challenge Type
- "Timing Challenge" (version=1)
- Click "Capture Now!" button while the timing window is active (showing a code with countdown)
- Window cycles between active (shows code + timer) and inactive ("Window will appear soon...")

## Solution Pattern
1. Wait for timing window to be active (shows 6-char code and countdown timer)
2. Click "Capture Now!" button while window is active
3. Real code is revealed: "Captured! The real code is: XXXXXX"
4. No radio modal present on this step
5. Enter code and submit

## Code Found
- 8TBC5T (revealed after clicking Capture during active window)

## Key Technical Details
- Timing window alternates states every ~3 seconds
- Must click button during "active" state when code is displayed
- Using JavaScript to find and click button works well:
```javascript
const buttons = Array.from(document.querySelectorAll('button'));
const captureBtn = buttons.find(b => b.textContent.trim() === 'Capture Now!');
if (captureBtn) captureBtn.click();
```

## Popups
- Multiple fixed position popups present
- Hide with style.display = 'none' (not remove())
