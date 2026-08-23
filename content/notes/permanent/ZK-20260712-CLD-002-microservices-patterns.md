---
id: ZK-20260712-CLD-002-microservices-patterns
title: Microservices Decomposition Patterns
type: permanent
theme: cloud-architecture
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [microservices, ddd, decomposition]
summary: Decompose services by business capability, not by technology layer.
links:
  - target: ZK-20260712-CLD-001-aws-well-architected
    type: supports
  - target: ZK-20260712-CLD-003-event-driven-architecture
    type: elaborates
---

## Decomposition Strategies

### By Business Capability
Each service owns a bounded context in Domain-Driven Design terms. A Risk service owns risk calculations, positions, and related data — it does not share a database with the Trades service.

### By Subdomain
- **Core domain**: competitive differentiator — invest heavily (e.g. real-time risk engine)
- **Supporting subdomain**: necessary but not differentiating (e.g. user notifications)
- **Generic subdomain**: buy or use open-source (e.g. authentication)

## Key Patterns

| Pattern | Problem Solved |
|---------|---------------|
| API Gateway | Single entry point, auth, rate limiting |
| Service Mesh (Istio) | Observability, mTLS, traffic management |
| Strangler Fig | Incremental migration from monolith |
| Saga | Distributed transactions without 2PC |
| CQRS | Separate read/write models for scale |
| Outbox Pattern | Reliable event publishing with DB writes |

## The Monolith Trap

A distributed monolith is worse than a monolith: you get the operational complexity of microservices with the tight coupling of a monolith. Start with a modular monolith, extract services only when team/scaling boundaries demand it.
