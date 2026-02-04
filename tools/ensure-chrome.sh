#!/bin/bash
# ensure-chrome.sh
# Ensures Chrome is running with remote debugging enabled
# Automatically kills existing instances and starts fresh if needed

PORT=${1:-9222}
MAX_RETRIES=3
PROFILE_DIR="${TMPDIR:-/tmp}/chrome-debug-profile"

test_chrome_debug_port() {
    curl -s --connect-timeout 2 "http://127.0.0.1:$PORT/json/version" > /dev/null 2>&1
    return $?
}

stop_all_chrome() {
    echo "Stopping all Chrome processes..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        pkill -9 "Google Chrome" 2>/dev/null || true
    else
        pkill -9 chrome 2>/dev/null || true
        pkill -9 chromium 2>/dev/null || true
    fi
    sleep 2
}

start_chrome_with_debugging() {
    echo "Starting Chrome with debugging on port $PORT..."

    if [[ "$OSTYPE" == "darwin"* ]]; then
        CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    else
        CHROME_PATH=$(which google-chrome || which chromium-browser || which chromium || echo "")
    fi

    if [[ -z "$CHROME_PATH" ]] || [[ ! -x "$CHROME_PATH" ]]; then
        echo "ERROR: Chrome not found"
        return 1
    fi

    "$CHROME_PATH" \
        --remote-debugging-port=$PORT \
        --user-data-dir="$PROFILE_DIR" \
        --no-first-run \
        --no-default-browser-check \
        &>/dev/null &

    sleep 3
    return 0
}

# Main logic
echo "=== Chrome Debug Setup ==="

for retry in $(seq 1 $MAX_RETRIES); do
    echo ""
    echo "Attempt $retry of $MAX_RETRIES"

    # Test if already working
    if test_chrome_debug_port; then
        echo "SUCCESS: Chrome DevTools accessible on port $PORT"
        exit 0
    fi

    echo "Chrome DevTools not accessible, resetting..."

    # Kill and restart
    stop_all_chrome

    # Clean profile on retry > 1
    if [[ $retry -gt 1 ]] && [[ -d "$PROFILE_DIR" ]]; then
        echo "Cleaning profile directory..."
        rm -rf "$PROFILE_DIR"
        sleep 1
    fi

    if ! start_chrome_with_debugging; then
        continue
    fi

    # Verify
    sleep 2
    if test_chrome_debug_port; then
        echo "SUCCESS: Chrome DevTools accessible on port $PORT"
        exit 0
    fi
done

echo "FAILED: Could not establish Chrome DevTools connection after $MAX_RETRIES attempts"
exit 1
