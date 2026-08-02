---
id: ZK-20260712-CLD-004-infrastructure-as-code
title: Infrastructure as Code — Terraform Best Practices
type: permanent
theme: cloud-architecture
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [terraform, iac, devops]
summary: Terraform enables reproducible, version-controlled cloud infrastructure.
links:
  - target: ZK-20260712-CLD-001-aws-well-architected
    type: supports
---

## Module Structure

```
infrastructure/
├── modules/
│   ├── vpc/
│   ├── eks-cluster/
│   └── rds-postgres/
├── environments/
│   ├── dev/
│   │   └── main.tf      # references modules
│   ├── staging/
│   └── prod/
└── backend.tf            # S3 + DynamoDB state locking
```

## State Management

- Remote state in S3 with DynamoDB for locking.
- Separate state files per environment and per module group.
- Never edit state manually. Use `terraform state mv` for refactors.

## Key Practices

1. **Plan before apply**: always review `terraform plan` output in CI before `apply`.
2. **Immutable infrastructure**: prefer replacing resources over modifying in-place.
3. **Tagging strategy**: `Environment`, `Team`, `CostCentre`, `ManagedBy=terraform`.
4. **Drift detection**: run `terraform plan` on a schedule to detect manual changes.
5. **Secrets**: never in `.tf` files. Use AWS Secrets Manager or Vault with the Terraform provider.
