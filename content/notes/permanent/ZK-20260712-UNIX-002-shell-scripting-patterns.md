---
id: ZK-20260712-UNIX-002-shell-scripting-patterns
title: Shell Scripting — Reliability Patterns
type: permanent
theme: unix-engineering
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [bash, shell-scripting, unix]
summary: Reliable shell scripts fail fast, quote variables, and handle errors explicitly.
links:
  - target: ZK-20260712-UNIX-001-unix-philosophy
    type: supports
  - target: ZK-20260712-CLD-004-infrastructure-as-code
    type: references
---

## Safety Header

Every production script should start with:

```bash
#!/usr/bin/env bash
set -euo pipefail
```

- `set -e`: exit immediately on error.
- `set -u`: treat unset variables as errors.
- `set -o pipefail`: pipe fails if any command in the pipeline fails.

## Variable Quoting

```bash
# WRONG — breaks if path has spaces
cp $source_file $dest_dir

# RIGHT
cp "$source_file" "$dest_dir"
```

Always double-quote variables to prevent word splitting and glob expansion.

## Idempotent Operations

Scripts that run infrastructure should be idempotent — running them twice produces the same result as running once.

```bash
# Idempotent directory creation
mkdir -p "$TARGET_DIR"

# Idempotent symlink
ln -sfn "$source" "$link"
```

## Error Handling Pattern

```bash
cleanup() {
    local exit_code=$?
    # cleanup actions
    exit $exit_code
}
trap cleanup EXIT

# ... rest of script
```

## Useful One-Liners

```bash
# Find files modified in last 24h
find . -mtime -1 -type f

# Monitor a log file in real time
tail -f /var/log/app.log | grep ERROR

# Show disk usage sorted
du -sh * | sort -rh | head -20

# Check which process owns a port
lsof -i :8080
```
