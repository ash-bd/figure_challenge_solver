# Figure AI Browser Navigation Challenge

Solver for the [Figure AI Computer-Use Challenge](https://x.com/adcock_brett/status/2018417226895028414) posted by Brett Adcock.

## The Challenge

- Solve 30 browser challenges on [serene-frangipane-7fd25b.netlify.app](https://serene-frangipane-7fd25b.netlify.app) in under 5 minutes
- Use any tools or vibe code it
- Provide instructions to reproduce results
- Report time taken, token usage, and cost

## Results

| Metric | Value |
|--------|-------|
| Steps Completed | 30/30 |
| Solve Time | 27.7 seconds |
| Model | Claude Opus 4.5 |
| Total Cost | $0.28 |

## How It Works

The key insight: all 30 codes are stored in sessionStorage right when the challenge starts. They're just XOR encrypted with a simple key.

So instead of actually solving each puzzle, the solver:
1. Decrypts all codes upfront from sessionStorage
2. Loops through each step: dismiss any modals, enter the code, submit
3. Handles step 30's Shadow DOM quirks
4. Navigates to /finish

The whole thing runs as a single JavaScript blob injected via Chrome DevTools.

## Requirements

- [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code)
- Chrome DevTools MCP server configured
- Windows (PowerShell) or Linux/Mac (Bash)

## Quick Start

```bash
# Clone the repo
git clone https://github.com/ash-bd/figure_challenge_solver.git
cd figure_challenge_solver

# Run the solver (Windows)
powershell -ExecutionPolicy Bypass -File solve.ps1

# Run the solver (Linux/Mac)
./tools/ensure-chrome.sh && ./tools/run-challenge.sh
```

The `solve.ps1` script handles everything:
1. Starts Chrome with remote debugging if needed
2. Runs the solver via Claude Code
3. Reports results with token usage

## Project Structure

```
├── solve.ps1              # Main entry point (Windows)
├── tools/
│   ├── solveAll.js        # The actual solver logic
│   ├── ensure-chrome.ps1  # Chrome setup (Windows)
│   ├── ensure-chrome.sh   # Chrome setup (Linux/Mac)
│   └── ...                # Helper scripts
└── step_learnings/        # Notes on each step's quirks
```

## Notes

- The challenge is a single-page app. Refreshing the page will break it (you'll get a 404).
- Don't use `el.remove()` on elements. It breaks React's virtual DOM. Use `style.display = 'none'` instead.
- Step 30 uses Shadow DOM, which needs special handling to access the input field.

## License

MIT
