#!/usr/bin/env pwsh
# run-challenge.ps1
# Runs the Figure AI Browser Challenge and captures all metrics including token usage

param(
    [switch]$SubmitEmail,
    [string]$Email = "agents@brettadcock.com"
)

$ErrorActionPreference = "Stop"

Write-Host "`n=== Figure AI Browser Challenge Runner ===" -ForegroundColor Cyan
Write-Host "Starting challenge with token tracking...`n" -ForegroundColor Yellow

# Generate unique session ID
$sessionId = [guid]::NewGuid().ToString()

# Create temp file for output
$outputFile = Join-Path $env:TEMP "challenge_result_$sessionId.json"

# Run the challenge
Write-Host "Running solver..." -ForegroundColor Green
$startTime = Get-Date

$result = echo "solve it" | claude -p --output-format json 2>&1

$endTime = Get-Date
$wallTime = ($endTime - $startTime).TotalSeconds

# Save raw output
$result | Out-File -FilePath $outputFile -Encoding UTF8

# Parse JSON result
try {
    $json = $result | ConvertFrom-Json

    # Extract metrics
    $metrics = @{
        "Session ID" = $json.session_id
        "Success" = if ($json.is_error) { "FAILED" } else { "SUCCESS" }
        "API Duration" = "$([math]::Round($json.duration_api_ms / 1000, 2))s"
        "Wall Duration" = "$([math]::Round($wallTime, 2))s"
        "Total Cost" = "`$$([math]::Round($json.total_cost_usd, 4))"
        "Input Tokens" = $json.usage.input_tokens
        "Output Tokens" = $json.usage.output_tokens
        "Cache Read Tokens" = $json.usage.cache_read_input_tokens
        "Cache Write Tokens" = $json.usage.cache_creation_input_tokens
        "Model" = ($json.modelUsage.PSObject.Properties | Select-Object -First 1).Name
    }

    # Display results
    Write-Host "`n=== CHALLENGE RESULTS ===" -ForegroundColor Cyan
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray

    foreach ($key in $metrics.Keys) {
        $value = $metrics[$key]
        Write-Host ("{0,-20}: " -f $key) -NoNewline -ForegroundColor White
        if ($key -eq "Success" -and $value -eq "SUCCESS") {
            Write-Host $value -ForegroundColor Green
        } elseif ($key -eq "Success") {
            Write-Host $value -ForegroundColor Red
        } elseif ($key -eq "Total Cost") {
            Write-Host $value -ForegroundColor Yellow
        } else {
            Write-Host $value -ForegroundColor Cyan
        }
    }

    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray

    # Show solver output if available
    if ($json.result) {
        Write-Host "`nSolver Output:" -ForegroundColor Yellow
        Write-Host $json.result -ForegroundColor White
    }

    # Generate submission report
    $report = @"

=== FIGURE AI CHALLENGE SUBMISSION ===
Date: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss UTC" -AsUTC)
Challenge URL: https://serene-frangipane-7fd25b.netlify.app

RESULTS:
- Status: $($metrics["Success"])
- Solver Time: (see solver output above)
- Wall Time: $($metrics["Wall Duration"])
- API Time: $($metrics["API Duration"])

TOKEN USAGE:
- Input Tokens: $($metrics["Input Tokens"])
- Output Tokens: $($metrics["Output Tokens"])
- Cache Read: $($metrics["Cache Read Tokens"])
- Cache Write: $($metrics["Cache Write Tokens"])
- Model: $($metrics["Model"])
- Total Cost: $($metrics["Total Cost"])

Session ID: $($metrics["Session ID"])
"@

    Write-Host $report -ForegroundColor White

    # Save report
    $reportFile = Join-Path (Get-Location) "challenge_report_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
    $report | Out-File -FilePath $reportFile -Encoding UTF8
    Write-Host "`nReport saved to: $reportFile" -ForegroundColor Green

} catch {
    Write-Host "Error parsing result: $_" -ForegroundColor Red
    Write-Host "Raw output saved to: $outputFile" -ForegroundColor Yellow
}
