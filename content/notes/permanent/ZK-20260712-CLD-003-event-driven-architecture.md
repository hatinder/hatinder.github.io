---
id: ZK-20260712-CLD-003-event-driven-architecture
title: Event-Driven Architecture with Kafka
type: permanent
theme: cloud-architecture
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [kafka, event-driven, streaming]
summary: Kafka decouples producers from consumers and enables replay, scaling, and audit trails.
links:
  - target: ZK-20260712-CLD-002-microservices-patterns
    type: supports
  - target: ZK-20260712-CLD-004-infrastructure-as-code
    type: references
---

## Core Kafka Concepts

- **Topic**: named log of ordered, immutable records.
- **Partition**: unit of parallelism; ordered within partition, not across.
- **Consumer Group**: each group reads a topic independently; partitions are balanced across group members.
- **Offset**: pointer to a consumer's position in a partition.

## Producer Guarantees

```java
Properties props = new Properties();
props.put("acks", "all");          // wait for all ISR replicas
props.put("retries", 3);
props.put("enable.idempotence", "true"); // exactly-once semantics
```

`acks=all` + `min.insync.replicas=2` + idempotent producer = **exactly-once** delivery at the Kafka level.

## Patterns for Financial Systems

**Trade Event Log**: every trade mutation published as an immutable event. Downstream risk, reporting, and compliance systems consume independently. Replay any point in history.

**Request-Reply over Kafka**: correlation ID in message headers; reply topic per request. Avoids tight HTTP coupling between services.

**Change Data Capture (CDC)**: Debezium captures DB changes into Kafka topics. Eliminates dual-writes. All services see a consistent event stream.

## Operational Considerations

- Retain topics long enough for replay (e.g. 7 days for risk, longer for audit).
- Monitor consumer lag — a growing lag means a downstream service is falling behind.
- Schema Registry (Avro/Protobuf) prevents breaking schema changes.
