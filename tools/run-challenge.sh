#!/bin/bash
# run-challenge.sh
# Runs the Figure AI Browser Challenge and captures all metrics including token usage

set -e

echo ""
echo "=== Figure AI Browser Challenge Runner ==="
echo "Starting challenge with token tracking..."
echo ""

# Create temp file for output
OUTPUT_FILE=$(mktemp /tmp/challenge_result_XXXXXX.json)

# Run the challenge
echo "Running solver..."
START_TIME=$(date +%s.%N)

echo "solve it" | claude -p --output-format json 2>&1 > "$OUTPUT_FILE"

END_TIME=$(date +%s.%N)
WALL_TIME=$(echo "$END_TIME - $START_TIME" | bc)

# Parse and display results
echo ""
echo "=== CHALLENGE RESULTS ==="
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Extract metrics using jq
if command -v jq &> /dev/null; then
    SESSION_ID=$(jq -r '.session_id // "N/A"' "$OUTPUT_FILE")
    IS_ERROR=$(jq -r '.is_error // false' "$OUTPUT_FILE")
    DURATION_API=$(jq -r '.duration_api_ms // 0' "$OUTPUT_FILE")
    TOTAL_COST=$(jq -r '.total_cost_usd // 0' "$OUTPUT_FILE")
    INPUT_TOKENS=$(jq -r '.usage.input_tokens // 0' "$OUTPUT_FILE")
    OUTPUT_TOKENS=$(jq -r '.usage.output_tokens // 0' "$OUTPUT_FILE")
    CACHE_READ=$(jq -r '.usage.cache_read_input_tokens // 0' "$OUTPUT_FILE")
    CACHE_WRITE=$(jq -r '.usage.cache_creation_input_tokens // 0' "$OUTPUT_FILE")
    MODEL=$(jq -r '.modelUsage | keys[0] // "unknown"' "$OUTPUT_FILE")
    RESULT=$(jq -r '.result // ""' "$OUTPUT_FILE")

    if [ "$IS_ERROR" = "true" ]; then
        STATUS="FAILED"
    else
        STATUS="SUCCESS"
    fi

    API_SECONDS=$(echo "scale=2; $DURATION_API / 1000" | bc)

    printf "%-20s: %s\n" "Session ID" "$SESSION_ID"
    printf "%-20s: %s\n" "Status" "$STATUS"
    printf "%-20s: %ss\n" "API Duration" "$API_SECONDS"
    printf "%-20s: %ss\n" "Wall Duration" "$WALL_TIME"
    printf "%-20s: \$%s\n" "Total Cost" "$TOTAL_COST"
    printf "%-20s: %s\n" "Input Tokens" "$INPUT_TOKENS"
    printf "%-20s: %s\n" "Output Tokens" "$OUTPUT_TOKENS"
    printf "%-20s: %s\n" "Cache Read Tokens" "$CACHE_READ"
    printf "%-20s: %s\n" "Cache Write Tokens" "$CACHE_WRITE"
    printf "%-20s: %s\n" "Model" "$MODEL"

    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

    if [ -n "$RESULT" ]; then
        echo ""
        echo "Solver Output:"
        echo "$RESULT"
    fi

    # Generate report
    REPORT_FILE="challenge_report_$(date +%Y%m%d_%H%M%S).txt"
    cat > "$REPORT_FILE" << EOF

=== FIGURE AI CHALLENGE SUBMISSION ===
Date: $(date -u +"%Y-%m-%d %H:%M:%S UTC")
Challenge URL: https://serene-frangipane-7fd25b.netlify.app

RESULTS:
- Status: $STATUS
- Wall Time: ${WALL_TIME}s
- API Time: ${API_SECONDS}s

TOKEN USAGE:
- Input Tokens: $INPUT_TOKENS
- Output Tokens: $OUTPUT_TOKENS
- Cache Read: $CACHE_READ
- Cache Write: $CACHE_WRITE
- Model: $MODEL
- Total Cost: \$$TOTAL_COST

Session ID: $SESSION_ID
EOF

    echo ""
    echo "Report saved to: $REPORT_FILE"

else
    echo "jq not found - showing raw output:"
    cat "$OUTPUT_FILE"
fi

# Cleanup
rm -f "$OUTPUT_FILE"
