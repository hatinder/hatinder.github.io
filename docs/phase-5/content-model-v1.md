# Content Model v1

## Objective
Define deterministic markdown structures and metadata so content can be rendered strategically in HTML while remaining markdown-first.

## Collections
- `content/notes/permanent/`: evergreen atomic notes.
- `content/notes/literature/`: source-backed notes.
- `content/notes/project/`: applied implementation notes. 
- `content/mocs/`: maps of content.
- `content/themes/`: theme landing markdown.

## Required Front Matter
```yaml
id: ZK-YYYYMMDD-HHMM-slug
title: Human readable title
type: permanent # permanent | literature | project | moc
theme: knowledge-systems
status: seed # seed | draft | evergreen | archived
created: YYYY-MM-DD
updated: YYYY-MM-DD
tags: [zettelkasten, graph]
summary: Single sentence summary.
links:
  - target: ZK-20260712-0900-example
    type: supports # supports | elaborates | contrasts | applies-to | references
```

## Type-Specific Rules
- `permanent`: minimum 1 typed link.
- `literature`: include `sources` array with title/author/locator.
- `project`: include `context`, `decision`, `result` sections in body.
- `moc`: include `children` array in front matter and ordered sections in body.

## Validation Rules
- `id` must be unique across all markdown content.
- every `links.target` must exist.
- `links.type` must be one of allowed edge types.
- `status: evergreen` cannot be orphaned.

## Render Contract
Build outputs:
- `data/knowledge/graph.json`
- `data/knowledge/notes.json`
- `data/knowledge/search-index.json`
- `data/knowledge/mocs.json`
