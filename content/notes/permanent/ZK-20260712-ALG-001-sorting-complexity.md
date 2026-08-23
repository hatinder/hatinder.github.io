---
id: ZK-20260712-ALG-001-sorting-complexity
title: Sorting Algorithm Complexity Comparison
type: permanent
theme: algorithms
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [sorting, complexity, big-o]
summary: A practical comparison of sorting algorithms by time and space complexity.
links:
  - target: ZK-20260712-ALG-002-quicksort
    type: elaborates
  - target: ZK-20260712-ALG-003-dynamic-programming
    type: references
---

## Overview

Choosing the right sorting algorithm depends on data size, ordering guarantees, and memory constraints.

| Algorithm  | Best    | Average  | Worst    | Space  | Stable |
|------------|---------|----------|----------|--------|--------|
| Quicksort  | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Mergesort  | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Heapsort   | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Timsort    | O(n)    | O(n log n) | O(n log n) | O(n) | Yes |
| Counting   | O(n+k)  | O(n+k)   | O(n+k)   | O(k)   | Yes |

## Key Insights

**Quicksort** is fastest in practice due to cache efficiency, but degrades to O(n²) on sorted input without a good pivot strategy (e.g., median-of-three or random pivot).

**Mergesort** guarantees O(n log n) and is stable — preferred for linked lists and external sorting where random access is expensive.

**Timsort** (Python, Java) exploits natural runs in real-world data, often achieving near O(n) on partially-sorted inputs.

## When To Use What

- Small arrays (< 20 elements): insertion sort (low constant factor)
- General purpose: quicksort with random pivot
- Stability required: mergesort or timsort
- Fixed memory: heapsort
- Integer range known: radix or counting sort
