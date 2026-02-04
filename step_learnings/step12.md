# Step 12 Learnings

## Challenge Type
- "Canvas Challenge"
- Draw 3 strokes on canvas to reveal code
- After strokes complete, click "Reveal Code" button

## Code Found
- VFYDEA

## Radio Answer
- "Option A - Correct Choice"

## Key Technical Discovery: React Canvas Drawing
Standard MouseEvent/PointerEvent dispatch does NOT work for React canvas.
Must call React props handlers directly:

```javascript
const canvas = document.querySelector('canvas');
const keys = Object.keys(canvas);
const reactPropsKey = keys.find(k => k.startsWith('__reactProps'));
const props = canvas[reactPropsKey];
const rect = canvas.getBoundingClientRect();

function createSyntheticEvent(type, clientX, clientY) {
  return {
    clientX: clientX,
    clientY: clientY,
    nativeEvent: {
      offsetX: clientX - rect.left,
      offsetY: clientY - rect.top
    },
    preventDefault: () => {},
    stopPropagation: () => {},
    target: canvas,
    currentTarget: canvas,
    type: type
  };
}

// Draw each stroke
for (let i = 0; i < 3; i++) {
  const startX = rect.left + 50 + (i * 60);
  const startY = rect.top + 40 + (i * 40);
  const endX = rect.left + 200 + (i * 50);
  const endY = rect.top + 100 + (i * 30);

  props.onMouseDown(createSyntheticEvent('mousedown', startX, startY));
  props.onMouseMove(createSyntheticEvent('mousemove', (startX + endX) / 2, (startY + endY) / 2));
  props.onMouseMove(createSyntheticEvent('mousemove', endX, endY));
  props.onMouseUp(createSyntheticEvent('mouseup', endX, endY));
}
```

## Reveal Code Button Issue
- After strokes complete, button shows "Reveal Code"
- Regular click may not work; need to call React onClick directly:

```javascript
const buttons = Array.from(document.querySelectorAll('button'));
const revealBtn = buttons.find(b => b.textContent === 'Reveal Code');
const reactPropsKey = Object.keys(revealBtn).find(k => k.startsWith('__reactProps'));
const props = revealBtn[reactPropsKey];
props.onClick({ preventDefault: () => {}, stopPropagation: () => {} });
```

## Step Sequence
1. Hide popups with style.display = 'none'
2. Click radio "Option A - Correct Choice"
3. Click "Submit & Continue" to dismiss modal
4. Draw 3 strokes on canvas using React props
5. Click "Reveal Code" button (may need React onClick)
6. Enter code VFYDEA
7. Click "Submit Code"
