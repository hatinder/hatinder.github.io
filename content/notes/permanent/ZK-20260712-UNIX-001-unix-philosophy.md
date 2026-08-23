---
id: ZK-20260712-UNIX-001-unix-philosophy
title: Unix Philosophy — Small Tools That Compose
type: permanent
theme: unix-engineering
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [unix, philosophy, design]
summary: Write programs that do one thing well and that work together via text streams.
links:
  - target: ZK-20260712-UNIX-002-shell-scripting-patterns
    type: elaborates
  - target: ZK-20260712-CLD-002-microservices-patterns
    type: applies-to
---

## The Three Rules (Doug McIlroy)

1. Write programs that **do one thing** and do it well.
2. Write programs that **work together**.
3. Write programs that **handle text streams**, because that is a universal interface.

## The Power of Pipes

```bash
# Find the 5 most common HTTP status codes in a log file
cat access.log | awk '{print $9}' | sort | uniq -c | sort -rn | head -5
```

Each tool does one job; the pipe composes them. Replace `awk` with a different parser without changing anything else.

## Why It Matters for Modern Engineering

- **Microservices are the Unix philosophy at service scale**: small, focused services communicating over well-defined interfaces.
- **Container images** should do one thing — single process, minimal footprint.
- **Functions** in FaaS (Lambda) carry this further: one event, one purpose.

## Anti-Patterns This Prevents

- God objects that know everything
- Tight coupling between unrelated concerns
- Hard-to-test monolithic functions
- Tools that need a GUI to be useful
