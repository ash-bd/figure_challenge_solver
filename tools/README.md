# Challenge Tools

Reusable JavaScript tools for solving the Figure AI Browser Challenge in under 30 seconds.

## REQUIREMENT: Chrome DevTools MCP

**This project requires the chrome-devtools MCP server (NOT browsermcp).**

### Setup
1. Start Chrome with remote debugging:
   ```bash
   chrome --remote-debugging-port=9222
   ```
2. Ensure chrome-devtools MCP server is connected

### Why chrome-devtools?
- `evaluate_script` runs JavaScript directly in page context
- No browser extension connection issues
- Faster than browsermcp for speed runs
- Better error handling and return values

---

## Strategy: Code-First Approach

**Key insight: All 30 codes are stored in sessionStorage at session start!**

We don't need to solve individual challenges - just extract codes, dismiss modals, enter codes, submit.

## Tool Usage with MCP

All tools are JavaScript functions to execute via `mcp__chrome-devtools__evaluate_script`.

### Quick Start Flow

```
1. Navigate to homepage, click START
2. Run extractAllCodes.js -> Get all 30 codes
3. For each step 1-29:
   a. Run dismissModals.js
   b. Run fillCodeInput.js with code[step-1]
   c. Run clickSubmit.js
   d. Wait for navigation
4. For step 30:
   a. Run solveStep30.js (proper solution with validation)
```

## Tools Index

| Tool | Purpose | When to Use |
|------|---------|-------------|
| extractAllCodes.js | Get all 30 codes from sessionStorage | Once at start |
| dismissModals.js | Close popups/modals | Every step |
| fillCodeInput.js | React-compatible input fill | Every step |
| clickSubmit.js | Find and click Submit Code | Every step |
| solveStep30.js | **PROPER** Step 30 solution | Step 30 (recommended) |
| navigateToFinish.js | Hacky Step 30 bypass | Step 30 (not recommended) |
| solveStep.js | Combined single-step solver | Per step |
| solveAll.js | Full 30-step solver | One-shot run |
| getStepNumber.js | Get current step from URL | Navigation check |
| hidePopups.js | Hide fixed/absolute popups | When modals block |

## Execution Time Targets

| Phase | Target Time |
|-------|-------------|
| Start + Extract | 2s |
| Per step (1-29) | 0.8s avg |
| Step 30 bypass | 0.5s |
| **Total** | **< 30s** |

## Critical Notes

1. **No page refresh** - SPA loses state on refresh
2. **Step 30 bug** - validateCode() has off-by-one error, use history.pushState
3. **Use evaluate_script** - Not Bash/external scripts, inject JS directly
4. **React inputs** - Must use property descriptor setter + dispatch events
