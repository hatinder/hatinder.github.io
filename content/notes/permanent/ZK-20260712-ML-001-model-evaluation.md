---
id: ZK-20260712-ML-001-model-evaluation
title: Model Evaluation Metrics — Classification and Regression
type: permanent
theme: machine-learning
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [ml, evaluation, metrics]
summary: Choosing the right metric matters more than optimising the wrong one.
links:
  - target: ZK-20260712-ML-002-llm-prompt-engineering
    type: references
  - target: ZK-20260712-ML-003-feature-engineering
    type: supports
---

## Classification Metrics

| Metric | Formula | Use When |
|--------|---------|----------|
| Accuracy | (TP+TN)/(TP+TN+FP+FN) | Balanced classes |
| Precision | TP/(TP+FP) | False positives are costly |
| Recall | TP/(TP+FN) | False negatives are costly |
| F1 Score | 2·P·R/(P+R) | Imbalanced classes |
| ROC-AUC | Area under ROC curve | Ranking quality |

**In fraud detection**: recall matters most — missing a fraud (FN) is worse than a false alarm.

**In spam filtering**: precision matters — a legitimate email going to spam is very disruptive.

## Regression Metrics

| Metric | Sensitivity to Outliers |
|--------|------------------------|
| MAE | Low — treats all errors equally |
| MSE / RMSE | High — penalises large errors quadratically |
| MAPE | Relative — good for forecasting |
| R² | Proportion of variance explained |

## Confusion Matrix Reading

```
                 Predicted
                 Pos    Neg
Actual   Pos  [ TP  |  FN ]
         Neg  [ FP  |  TN ]
```

A model with high precision but low recall is conservative (misses positives). High recall but low precision is aggressive (many false alarms). F1 balances both.
