# Step 22 Learnings

## Challenge Type
- "WebSocket Challenge" (NOT Service Worker Challenge as previously documented)
- Simulated WebSocket connection that reveals code through a terminal-style interface

## Steps to Complete
1. Click "Connect" button to establish simulated WebSocket connection
2. Wait for connection sequence:
   - "Connecting..."
   - "Connection established"
   - "Receiving data..."
   - "Data received: [encrypted]"
   - "Decrypting..."
   - "Ready to reveal code"
3. Click "Reveal Code" button to display the code in terminal
4. Code appears as "Code: XXXXXX" in the terminal output
5. Handle radio modal (select "Option C - Correct Choice")
6. Submit modal
7. Enter code and submit

## Code Found
- 2WP2NM

## Radio Answer
- "Option C - Correct Choice"

## Technical Notes
- WebSocket is simulated (not a real WebSocket connection)
- The Connect button needs to be clicked via JavaScript if the first click doesn't register
- After connecting, a "Reveal Code" button appears
- The code is displayed in a terminal-style output area
- Button changes from "Connect" to "Connected" (disabled) after connection

## Popup Handling
- Use style.display = 'none' to hide popups (NOT el.remove())
- Multiple popup types present: "Limited time offer!", "Warning!", "Click here for amazing deals!"
- Modal dialog with fake close button present
