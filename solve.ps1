#!/usr/bin/env pwsh
# solve.ps1 - One-click solver for Figure AI Challenge
# Usage: .\solve.ps1

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "=== Figure AI Challenge Solver ===" -ForegroundColor Cyan

# Step 1: Ensure Chrome is ready
Write-Host "`n[1/2] Setting up Chrome..." -ForegroundColor Yellow
& powershell -ExecutionPolicy Bypass -File "$ScriptDir\tools\ensure-chrome.ps1"
if ($LASTEXITCODE -ne 0) {
    Write-Host "FAILED: Could not set up Chrome" -ForegroundColor Red
    exit 1
}

# Step 2: Run the solver via Claude
Write-Host "`n[2/2] Running solver..." -ForegroundColor Yellow

$prompt = @"
Execute these steps using chrome-devtools MCP:
1. mcp__chrome-devtools__navigate_page with url="https://serene-frangipane-7fd25b.netlify.app" type="url"
2. mcp__chrome-devtools__take_snapshot to find START button
3. mcp__chrome-devtools__click on the START button
4. Read tools/solveAll.js and execute it via mcp__chrome-devtools__evaluate_script
5. Report: success status, steps completed, time taken
"@

$result = $prompt | claude -p --dangerously-skip-permissions --output-format json 2>&1

# Parse and display results
try {
    $json = $result | ConvertFrom-Json

    Write-Host "`n=== RESULTS ===" -ForegroundColor Cyan
    Write-Host "Status: $(if ($json.is_error) { 'FAILED' } else { 'SUCCESS' })" -ForegroundColor $(if ($json.is_error) { 'Red' } else { 'Green' })
    Write-Host "Cost: `$$([math]::Round($json.total_cost_usd, 4))" -ForegroundColor Yellow
    Write-Host "Duration: $([math]::Round($json.duration_ms / 1000, 1))s" -ForegroundColor White
    Write-Host "`nOutput:" -ForegroundColor White
    Write-Host $json.result
} catch {
    Write-Host "Raw output:" -ForegroundColor Yellow
    Write-Host $result
}
