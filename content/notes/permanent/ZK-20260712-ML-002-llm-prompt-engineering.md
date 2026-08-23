---
id: ZK-20260712-ML-002-llm-prompt-engineering
title: LLM Prompt Engineering Patterns
type: permanent
theme: machine-learning
status: evergreen
created: 2026-07-12
updated: 2026-07-12
tags: [llm, prompt-engineering, ai]
summary: Structured prompts dramatically improve LLM output quality and reliability.
links:
  - target: ZK-20260712-ML-001-model-evaluation
    type: references
  - target: ZK-20260712-ML-003-feature-engineering
    type: references
---

## Core Patterns

### 1. Zero-Shot Prompting
Ask directly without examples. Works for common tasks the model has seen in training.

```
Summarise this risk report in 3 bullet points:
[report text]
```

### 2. Few-Shot Prompting
Provide 2–5 examples of input/output pairs before the actual request. Dramatically improves formatting consistency and task adherence.

### 3. Chain-of-Thought (CoT)
Instruct the model to reason step-by-step before giving a final answer.

```
Think step by step. What is the VaR impact of adding a 1M EUR long position in 10-year Bunds?
```

### 4. Role Prompting
```
You are a senior risk analyst at an investment bank. Review this trade for regulatory capital implications.
```

### 5. Output Structuring
Specify exact output format to make responses parseable.

```
Return a JSON object with fields: risk_level (low|medium|high), reason (string), suggested_action (string).
```

## Prompt Injection Awareness

Never concatenate untrusted user input directly into prompts that access sensitive data. Validate and sanitise inputs. Use system prompts to set hard constraints the model must not override.

## Temperature and Top-P

- `temperature=0`: deterministic, best for code/structured output.
- `temperature=0.7`: balanced creativity for analysis.
- `temperature=1.0`: creative writing, brainstorming.
- `top_p=0.9`: nucleus sampling, limits token set to 90% probability mass.
