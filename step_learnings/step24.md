# Step 24 Learnings

## Challenge Type (version=1)
- "Mutation Challenge"
- Trigger 5 DOM mutations to reveal the code
- Click "Trigger Mutation" button multiple times (via JS button.click() loop works well)
- After 5+ mutations, click "Complete (X/5)" button to reveal code
- Button changes to "Code Revealed" when clicked

## Code Found
- UHLPHN (for Mutation Challenge version=1)

## Radio Modal
- Radio answer: "Option A - Correct Choice"
- Select the radio option and click "Submit & Continue"

## Key Pattern
1. Click "Trigger Mutation" button 5+ times (JS loop with button.click() works)
2. Click "Complete (X/5)" button - this reveals the code
3. Code appears as "Mutations complete! The code is: XXXXXX"
4. Hide popups with style.display = 'none'
5. Select radio option "Option A - Correct Choice" and submit modal
6. Enter code and click "Submit Code"

## Notes
- The first click on "Complete (X/5)" enables the button
- The second click on it reveals the code
- Code is dynamically generated per session
