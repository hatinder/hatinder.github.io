---
id: ZK-20260712-QF-002-xva-adjustments
title: XVA — Valuation Adjustments for Derivatives
type: permanent
theme: quantitative-finance
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [xva, derivatives, credit-risk]
summary: XVA adjustments account for counterparty credit risk, funding costs, and capital charges.
links:
  - target: ZK-20260712-QF-001-var-calculation
    type: supports
  - target: ZK-20260712-QF-003-fixed-income-basics
    type: references
---

## The XVA Family

| Adjustment | Full Name | What It Captures |
|------------|-----------|-----------------|
| CVA | Credit Valuation Adjustment | Expected loss from counterparty default |
| DVA | Debit Valuation Adjustment | Own default risk (controversial) |
| FVA | Funding Valuation Adjustment | Cost of funding uncollateralised positions |
| MVA | Margin Valuation Adjustment | Cost of posting initial margin |
| KVA | Capital Valuation Adjustment | Cost of regulatory capital |
| ColVA | Collateral Valuation Adjustment | Non-cash or non-standard collateral |

## CVA Intuition

CVA = Expected Exposure (EE) × Probability of Default (PD) × Loss Given Default (LGD)

More precisely:
```
CVA ≈ (1-R) × Σ EE(t_i) × ΔPD(t_i)
```
where R is recovery rate and EE is discounted expected positive exposure at each time step.

## CVA Desk Reality

At investment banks, CVA is managed centrally by a dedicated desk which hedges the credit risk using CDS. This centralises counterparty risk management and allows pricing it back into trades at inception.

## Regulatory Angle

Under **SA-CVA** (Basel III), banks must hold capital against CVA volatility — not just the CVA level. This incentivises hedging CVA with eligible instruments (CDS, index CDS).
