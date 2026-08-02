---
id: ZK-20260712-CLD-001-aws-well-architected
title: AWS Well-Architected Framework — Five Pillars
type: permanent
theme: cloud-architecture
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [aws, well-architected, cloud]
summary: Five pillars that define production-grade cloud architecture on AWS.
links:
  - target: ZK-20260712-CLD-002-microservices-patterns
    type: elaborates
  - target: ZK-20260712-CLD-003-event-driven-architecture
    type: supports
---

## The Five Pillars

### 1. Operational Excellence
Automate everything. Infrastructure as code (CloudFormation / Terraform). Runbooks for all operational procedures. Monitor with structured logging and distributed tracing.

### 2. Security
Defence in depth: IAM least-privilege, VPC network segmentation, encryption at rest (KMS) and in transit (TLS). Enable GuardDuty, Security Hub, and CloudTrail in all accounts.

### 3. Reliability
Design for failure. Multi-AZ deployments. Auto Scaling groups with health checks. Circuit breakers on inter-service calls. RTO/RPO defined per service tier.

### 4. Performance Efficiency
Right-size compute. Use managed services where possible (RDS, ElastiCache, SQS). Cache aggressively at every layer. Profile before optimising.

### 5. Cost Optimisation
Tag everything. Rightsizing reports. Reserved Instances for baseline, Spot for batch. Delete unattached EBS volumes. Set billing alerts.

## Application to Financial Platforms

Risk and lending platforms require **Reliability** and **Security** as primary pillars — RTO measured in minutes, compliance audit trails mandatory. Performance Efficiency matters for real-time pricing engines where latency directly impacts P&L.
