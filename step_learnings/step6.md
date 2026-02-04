# Step 6 Learnings

## Challenge Type
- "Drag-and-Drop Challenge"
- Fill 6 slots with any pieces to reveal the code
- 12 available pieces (K, T, Z, 5, W, Z, Y, S, V, 7, T, 7)
- Progress tracker shows 0/6 -> 6/6

## Code Found
- XSMFN7

## Radio Answer
- None for this step (no modal appeared after code submission)

## Solution
Use mcp__chrome-devtools__drag with verbose snapshot to find UIDs:

1. Get verbose snapshot to find:
   - Draggable pieces: group elements (e.g., uid=448_15 for "K")
   - Drop zones: ignored elements containing "Slot N" text (e.g., uid=448_30 for Slot 1)

2. Drag 6 pieces to 6 slots:
```
drag(from_uid=piece_group_uid, to_uid=slot_ignored_uid)
```

3. After 6/6 filled, code is revealed: "Challenge completed! The code is: XSMFN7"

4. Hide popups, fill code, click Submit Code

## Key Notes
- JavaScript DataTransfer drag events do NOT work - must use mcp__chrome-devtools__drag tool
- UIDs change after each drag, so get fresh snapshot before next drag OR do all drags quickly
- Pieces are in `group` elements in verbose snapshot
- Drop zones are in nested `ignored` elements
- The specific pieces dragged don't matter, just need to fill all 6 slots
