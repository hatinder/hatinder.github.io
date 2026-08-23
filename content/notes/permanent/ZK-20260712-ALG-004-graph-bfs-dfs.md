---
id: ZK-20260712-ALG-004-graph-bfs-dfs
title: BFS and DFS — When to Use Which Graph Traversal
type: permanent
theme: algorithms
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [graphs, bfs, dfs, traversal]
summary: BFS explores layer by layer; DFS goes deep first. Each is optimal for different problems.
links:
  - target: ZK-20260712-ALG-005-dijkstra
    type: elaborates
  - target: ZK-20260712-ALG-003-dynamic-programming
    type: contrasts
---

## BFS (Breadth-First Search)

Uses a **queue**. Explores all neighbours at depth d before moving to depth d+1.

```python
from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbour in graph[node]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)
```

**Use BFS when:** finding shortest path in unweighted graphs, level-order traversal, nearest reachable node.

## DFS (Depth-First Search)

Uses a **stack** (or recursion). Goes as deep as possible before backtracking.

```python
def dfs(graph, node, visited=None):
    if visited is None: visited = set()
    visited.add(node)
    for neighbour in graph[node]:
        if neighbour not in visited:
            dfs(graph, neighbour, visited)
```

**Use DFS when:** detecting cycles, topological sort, connected components, maze solving, generating permutations.

## Comparison

| | BFS | DFS |
|---|---|---|
| Data structure | Queue | Stack / recursion |
| Shortest path | Yes (unweighted) | No |
| Memory | O(width) — can be large | O(depth) — can be deep |
| Cycle detection | Yes | Yes |
| Topological sort | No | Yes (DFS-based) |
