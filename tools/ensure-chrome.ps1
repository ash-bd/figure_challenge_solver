#!/usr/bin/env pwsh
# ensure-chrome.ps1
# Ensures Chrome is running with remote debugging enabled
# Automatically kills existing instances and starts fresh if needed

param(
    [int]$Port = 9222,
    [int]$MaxRetries = 3,
    [string]$ProfileDir = "$env:TEMP\chrome-debug-profile"
)

function Test-ChromeDebugPort {
    param([int]$Port)
    try {
        $response = Invoke-RestMethod -Uri "http://127.0.0.1:$Port/json/version" -TimeoutSec 2 -ErrorAction Stop
        return $true
    } catch {
        return $false
    }
}

function Stop-AllChrome {
    Write-Host "Stopping all Chrome processes..." -ForegroundColor Yellow
    Get-Process chrome -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

function Start-ChromeWithDebugging {
    param([int]$Port, [string]$ProfileDir)

    $chromePaths = @(
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    )

    $chromePath = $chromePaths | Where-Object { Test-Path $_ } | Select-Object -First 1

    if (-not $chromePath) {
        Write-Host "ERROR: Chrome not found" -ForegroundColor Red
        return $false
    }

    Write-Host "Starting Chrome with debugging on port $Port..." -ForegroundColor Green
    Start-Process $chromePath -ArgumentList "--remote-debugging-port=$Port", "--user-data-dir=$ProfileDir", "--no-first-run", "--no-default-browser-check"
    Start-Sleep -Seconds 3
    return $true
}

# Main logic
Write-Host "=== Chrome Debug Setup ===" -ForegroundColor Cyan

for ($retry = 1; $retry -le $MaxRetries; $retry++) {
    Write-Host "`nAttempt $retry of $MaxRetries" -ForegroundColor White

    # Test if already working
    if (Test-ChromeDebugPort -Port $Port) {
        Write-Host "SUCCESS: Chrome DevTools accessible on port $Port" -ForegroundColor Green
        exit 0
    }

    Write-Host "Chrome DevTools not accessible, resetting..." -ForegroundColor Yellow

    # Kill and restart
    Stop-AllChrome

    # Clean profile on retry > 1
    if ($retry -gt 1 -and (Test-Path $ProfileDir)) {
        Write-Host "Cleaning profile directory..." -ForegroundColor Yellow
        Remove-Item -Path $ProfileDir -Recurse -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 1
    }

    if (-not (Start-ChromeWithDebugging -Port $Port -ProfileDir $ProfileDir)) {
        continue
    }

    # Verify
    Start-Sleep -Seconds 2
    if (Test-ChromeDebugPort -Port $Port) {
        Write-Host "SUCCESS: Chrome DevTools accessible on port $Port" -ForegroundColor Green
        exit 0
    }
}

Write-Host "FAILED: Could not establish Chrome DevTools connection after $MaxRetries attempts" -ForegroundColor Red
exit 1
