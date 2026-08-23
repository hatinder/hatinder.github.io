---
id: ZK-20260712-ALG-002-quicksort
title: Quicksort — Partition Strategy and Pivot Selection
type: permanent
theme: algorithms
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [sorting, quicksort, divide-and-conquer]
summary: Quicksort partitions around a pivot; pivot choice dominates performance.
links:
  - target: ZK-20260712-ALG-001-sorting-complexity
    type: supports
  - target: ZK-20260712-ALG-004-graph-bfs-dfs
    type: references
---

## How Quicksort Works

Quicksort is a divide-and-conquer algorithm:

1. Choose a **pivot** element.
2. **Partition**: rearrange so elements < pivot come before it, elements > pivot come after.
3. Recursively apply to each sub-array.

```python
def quicksort(arr, lo, hi):
    if lo < hi:
        pivot_idx = partition(arr, lo, hi)
        quicksort(arr, lo, pivot_idx - 1)
        quicksort(arr, pivot_idx + 1, hi)

def partition(arr, lo, hi):
    pivot = arr[hi]
    i = lo - 1
    for j in range(lo, hi):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[hi] = arr[hi], arr[i + 1]
    return i + 1
```

## Pivot Strategies

| Strategy | Description | Risk |
|----------|-------------|------|
| Last element | Simple, classic | O(n²) on sorted input |
| Random | Pick random index | Avoids adversarial inputs |
| Median-of-three | Median of first/mid/last | Better average case |
| Ninther | Median of medians | Robust, used in introsort |

## Introsort

Modern standard libraries (C++ `std::sort`) use **introsort**: quicksort with a fallback to heapsort when recursion depth exceeds `2 log n`, preventing worst-case behaviour.
