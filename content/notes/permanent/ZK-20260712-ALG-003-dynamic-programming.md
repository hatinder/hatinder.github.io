---
id: ZK-20260712-ALG-003-dynamic-programming
title: Dynamic Programming — Optimal Substructure and Memoisation
type: permanent
theme: algorithms
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [dp, optimisation, memoisation]
summary: DP solves problems by breaking them into overlapping subproblems and caching results.
links:
  - target: ZK-20260712-ALG-001-sorting-complexity
    type: references
  - target: ZK-20260712-ALG-004-graph-bfs-dfs
    type: contrasts
---

## Two Conditions for DP

A problem is solvable with DP when:

1. **Optimal substructure**: the optimal solution contains optimal solutions to subproblems.
2. **Overlapping subproblems**: the same subproblems recur many times.

## Top-Down (Memoisation) vs Bottom-Up (Tabulation)

```python
# Top-down: natural recursion + cache
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)

# Bottom-up: fill table iteratively
def fib_tab(n):
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]
```

## Classic DP Problems

| Problem | State | Transition | Complexity |
|---------|-------|-----------|------------|
| Fibonacci | dp[n] | dp[n-1]+dp[n-2] | O(n) |
| 0/1 Knapsack | dp[i][w] | max(skip, take) | O(nW) |
| LCS | dp[i][j] | match or skip | O(mn) |
| Edit Distance | dp[i][j] | insert/delete/replace | O(mn) |
| Coin Change | dp[amount] | min coins | O(amount×coins) |

## Space Optimisation

Many 2D DP tables can be reduced to 1D by observing that only the previous row (or two values) are needed. This halves or further reduces space from O(mn) to O(n).
