---
id: ZK-20260712-QF-003-fixed-income-basics
title: Fixed Income Fundamentals — Duration, Convexity, and Yield
type: permanent
theme: quantitative-finance
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [fixed-income, duration, bonds]
summary: Duration measures interest rate sensitivity; convexity corrects for non-linearity.
links:
  - target: ZK-20260712-QF-002-xva-adjustments
    type: references
---

## Bond Price and Yield

Bond price is the present value of all cash flows:

$$P = \sum_{t=1}^{T} \frac{C}{(1+y)^t} + \frac{F}{(1+y)^T}$$

where C = coupon, F = face value, y = yield-to-maturity.

**Price and yield move inversely**: when yields rise, bond prices fall.

## Duration

**Macaulay Duration** = weighted average time to receive cash flows (in years).

**Modified Duration** = price sensitivity to yield changes:

$$\text{Modified Duration} = -\frac{1}{P}\frac{dP}{dy} \approx \frac{\text{Macaulay Duration}}{1+y}$$

Rule of thumb: a bond with modified duration 5 will lose ~5% in value if yields rise 100bps.

```python
delta_P = -modified_duration * delta_y * P
```

## Convexity

Duration is a linear approximation. Convexity corrects for the curvature of the price-yield relationship:

$$\Delta P \approx -D \cdot \Delta y \cdot P + \frac{1}{2} C \cdot (\Delta y)^2 \cdot P$$

Positive convexity (standard bonds) means price gains from falling yields exceed losses from rising yields — good for the holder.

## DV01

Dollar Value of a Basis Point: change in portfolio value for a 1bp parallel shift in yield curve. The standard risk measure for rates trading desks.
