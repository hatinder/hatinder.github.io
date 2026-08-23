---
id: ZK-20260712-QF-001-var-calculation
title: Value at Risk (VaR) — Methods and Limitations
type: permanent
theme: quantitative-finance
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [var, risk, quant-finance]
summary: VaR estimates maximum expected loss at a given confidence level over a holding period.
links:
  - target: ZK-20260712-QF-002-xva-adjustments
    type: elaborates
  - target: ZK-20260712-ML-003-feature-engineering
    type: references
---

## Definition

**VaR(α, T)** = the loss L such that P(loss > L) = 1 - α over horizon T.

A 1-day 99% VaR of $1M means: there is a 1% probability of losing more than $1M on any given day.

## Three Methods

### 1. Historical Simulation
Replay the last N days of actual P&L.

```python
returns = portfolio.pct_change().dropna()
var_99 = np.percentile(returns, 1) * portfolio_value
```

**Pros**: captures fat tails and correlations automatically.  
**Cons**: assumes history repeats; slow to react to regime changes.

### 2. Variance-Covariance (Parametric)
Assumes normal distribution of returns.

```
VaR = Z_α × σ × √T × Portfolio Value
Z_99 = 2.326
```

**Pros**: fast, analytically tractable.  
**Cons**: underestimates tail risk; assumes normality and linear positions.

### 3. Monte Carlo Simulation
Simulate thousands of scenarios using stochastic models.

**Pros**: handles non-linear instruments (options), custom distributions.  
**Cons**: computationally expensive; model risk.

## Limitations of VaR

- VaR says nothing about losses **beyond** the threshold (tail shape).
- Not sub-additive: VaR(A+B) can exceed VaR(A) + VaR(B).
- Use **Expected Shortfall (CVaR)** = average loss beyond VaR — is sub-additive and preferred under Basel III.

## Backtesting

Kupiec test and Christoffersen test verify whether VaR exceedances match expected frequency. Regulators require backtesting over 250 trading days.
