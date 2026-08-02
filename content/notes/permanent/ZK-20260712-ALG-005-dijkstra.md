---
id: ZK-20260712-ALG-005-dijkstra
title: Dijkstra's Algorithm — Shortest Path in Weighted Graphs
type: permanent
theme: algorithms
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [graphs, shortest-path, dijkstra, priority-queue]
summary: Dijkstra finds the shortest path from a source in O((V+E) log V) using a min-heap.
links:
  - target: ZK-20260712-ALG-004-graph-bfs-dfs
    type: supports
---

## Algorithm

```python
import heapq

def dijkstra(graph, source):
    dist = {node: float('inf') for node in graph}
    dist[source] = 0
    heap = [(0, source)]          # (distance, node)

    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]: continue  # stale entry
        for v, weight in graph[u]:
            if dist[u] + weight < dist[v]:
                dist[v] = dist[u] + weight
                heapq.heappush(heap, (dist[v], v))
    return dist
```

## Key Constraints

- **Non-negative weights only.** Negative edges break the greedy assumption. Use Bellman-Ford instead.
- **Complexity**: O((V + E) log V) with a binary heap; O(V log V + E) with a Fibonacci heap.

## Real-World Applications

- Network routing protocols (OSPF)
- GPS navigation (A* is Dijkstra with a heuristic)
- Financial transaction graph shortest paths
- Dependency resolution in build systems
