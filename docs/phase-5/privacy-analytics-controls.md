# Privacy And Analytics Controls

## Current Policy
- GA must not load until explicit consent.
- consent state persisted in local storage.
- users can reopen cookie settings and change choice.

## Knowledge Pages Requirements
- no hidden tracking scripts in markdown render path.
- graph/search interactions are client-side and not sent externally without consent.
- if analytics is accepted, only anonymized event categories are sent.

## Event Taxonomy (Consent Required)
- `knowledge_note_open`
- `knowledge_graph_node_focus`
- `knowledge_search_query`

## Validation
- network inspection must show no GA calls before consent.
- disabling consent must stop further analytics events.
