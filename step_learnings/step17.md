# Step 17 Learnings

## Challenge Type
- "Gesture Challenge" - Draw a square on canvas
- Draw a square shape on the canvas, then click "Complete Challenge"

## Solution Pattern
1. Hide popups first (display: none)
2. Find canvas element
3. Draw a continuous square using native DOM mouse events:
   - Create MouseEvent with proper clientX/clientY coordinates
   - Add nativeEvent property with offsetX/offsetY for React
   - mousedown at start point
   - mousemove along all 4 edges (top, right, bottom, left)
   - mouseup at end point
4. Click "Complete Challenge" button
5. Code is revealed after successful shape recognition

## Canvas Drawing Code
```javascript
const canvas = document.querySelector('canvas');
const rect = canvas.getBoundingClientRect();

// Define square in center of canvas
const centerX = 200, centerY = 150, halfSize = 50;
const topLeft = { x: centerX - halfSize, y: centerY - halfSize };
const topRight = { x: centerX + halfSize, y: centerY - halfSize };
const bottomRight = { x: centerX + halfSize, y: centerY + halfSize };
const bottomLeft = { x: centerX - halfSize, y: centerY + halfSize };

function createMouseEvent(type, x, y) {
  const event = new MouseEvent(type, {
    bubbles: true, cancelable: true,
    clientX: rect.left + x, clientY: rect.top + y,
    view: window
  });
  Object.defineProperty(event, 'nativeEvent', {
    value: { offsetX: x, offsetY: y }, writable: false
  });
  return event;
}

// Draw continuous square
canvas.dispatchEvent(createMouseEvent('mousedown', topLeft.x, topLeft.y));
// Move along all edges with multiple intermediate points
// ... (top, right, bottom, left edges)
canvas.dispatchEvent(createMouseEvent('mouseup', topLeft.x, topLeft.y));
```

## Code Found
- 6AJQ6G

## Key Learnings
- React canvas needs nativeEvent property with offsetX/offsetY
- Native DOM MouseEvent dispatch works for canvas drawing
- Draw continuous square without lifting (one mousedown/mouseup pair)
- Use multiple intermediate points along each edge for smooth lines
- Button changes from "Draw something first" to "Complete Challenge" after drawing
- Button shows "Code Revealed" after successful recognition

## No Radio Modal
- Step 17 does not have a radio modal (unlike some other steps)
