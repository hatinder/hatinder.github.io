---
id: ZK-20260712-ML-003-feature-engineering
title: Feature Engineering for Financial Time Series
type: permanent
theme: machine-learning
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [ml, feature-engineering, time-series]
summary: Feature quality dominates model performance — garbage in, garbage out.
links:
  - target: ZK-20260712-ML-001-model-evaluation
    type: supports
  - target: ZK-20260712-QF-001-var-calculation
    type: applies-to
---

## Time-Series Feature Types

### Lag Features
Previous values as predictors: `price_t-1`, `price_t-5`, `price_t-22` (daily, weekly, monthly).

### Rolling Statistics
```python
df['rolling_mean_20'] = df['price'].rolling(20).mean()
df['rolling_std_20']  = df['price'].rolling(20).std()
df['rolling_zscore']  = (df['price'] - df['rolling_mean_20']) / df['rolling_std_20']
```

### Returns and Log Returns
```python
df['return'] = df['price'].pct_change()
df['log_return'] = np.log(df['price'] / df['price'].shift(1))
```

Log returns are preferred because they are additive over time and approximately normally distributed for small values.

## Common Pitfalls

1. **Look-ahead bias**: using future data to compute features. Always compute features using only data available at prediction time.
2. **Data leakage**: target variable information embedded in features (e.g. using end-of-day price to predict intraday move).
3. **Non-stationarity**: raw prices are non-stationary. Use returns or differences.
4. **Survivorship bias**: training on only companies that existed at end of period skews results.

## Normalisation

Use **RobustScaler** (IQR-based) for financial data — resistant to outliers from market shocks that StandardScaler would amplify.
