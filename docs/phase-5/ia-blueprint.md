# Phase 5 Information Architecture Blueprint

## Purpose

Define the canonical information architecture for a public, philanthropy-first Zettelkasten knowledge site that is useful for learners, practitioners, and researchers.

## IA Principles

- Public-first: content is designed for broad educational value, not a narrow hiring funnel.
- Atomic notes: each note captures one clear idea and links to related ideas.
- Networked knowledge: value increases through explicit links and typed relationships.
- Progressive discovery: support both linear onboarding and non-linear exploration.
- Build determinism: metadata and links must be machine-readable for static generation.

## Top-Level Site Map

1. Home (`/`)
2. Start Here (`/start-here/`)
3. Themes (`/themes/`)
4. Notes (`/notes/`)
5. MOCs (`/mocs/`)
6. Graph (`/graph/`)
7. Search (`/search/`)
8. About (`/about/`)

## Audience Entry Paths

- Learner path:
  - Start Here -> Foundations MOC -> Core Notes -> Theme Deep Dives
- Practitioner path:
  - Themes -> Pattern/Playbook Notes -> Linked Case Notes
- Researcher path:
  - MOCs -> Literature Notes -> Permanent Notes -> Graph Neighborhood Exploration

## Content Types

1. Permanent Note
   - Stable, evergreen idea expressed in own words.
   - Must include links to at least one related note.
2. Literature Note
   - Source-backed insights from books, papers, articles.
   - Must include source metadata and extracted claims.
3. Project Note
   - Applied work, experiments, implementation decisions, outcomes.
   - Must include context, constraints, and result.
4. MOC (Map of Content)
   - Curated navigation node for a topic area.
   - Must contain ordered links and rationale for grouping.

## URL and File Conventions

- Root folder structure:
  - `content/notes/permanent/`
  - `content/notes/literature/`
  - `content/notes/project/`
  - `content/mocs/`
  - `content/themes/`
  - `data/graph/`
- Filename pattern:
  - `<note_id>-<slug>.md`
- Note ID pattern:
  - `ZK-YYYYMMDD-HHMM-<shortcode>`
  - Example: `ZK-20260712-0930-linking-semantics`

## Front Matter Schema (v1)

```yaml
id: ZK-20260712-0930-linking-semantics
title: Linking Semantics In Knowledge Systems
type: permanent # permanent | literature | project | moc
status: evergreen # seed | draft | evergreen | archived
created: 2026-07-12
updated: 2026-07-12
tags:
  - zettelkasten
  - knowledge-graph
theme: knowledge-systems
summary: One sentence summary of the note.
sources:
  - title: How to Take Smart Notes
    author: Sonke Ahrens
    locator: Chapter 3
links:
  - target: ZK-20260712-1015-backlink-policy
    type: supports # supports | elaborates | contrasts | applies-to | references
    context: Why backlink quality affects discoverability.
```

## Link and Edge Semantics

Allowed edge types:

- `supports`: target reinforces this note.
- `elaborates`: target adds detail/expansion.
- `contrasts`: target provides alternative or contradiction.
- `applies-to`: target is an application context.
- `references`: target is cited for context.

Rules:

- Each note must have at least one outgoing typed link.
- Self-links are invalid.
- Duplicate edges with same `target` and `type` are invalid.
- Links to missing IDs are invalid and fail content validation.

## Navigation Model

- Global navigation:
  - Home, Start Here, Themes, Notes, MOCs, Graph, Search, About
- Local navigation per note:
  - Parent Theme
  - Related MOCs
  - Outgoing links (typed)
  - Backlinks (auto-generated)
- MOC traversal:
  - Ordered sections: Fundamentals -> Patterns -> Applications -> Further Reading

## Content Lifecycle

1. Capture (fleeting notes, optional/private)
2. Distill into literature notes with source anchors
3. Convert into permanent notes in own words
4. Link into existing network with typed edges
5. Curate into MOCs and themes
6. Periodic review for status updates and archival

## Backlink and Orphan Policy

- Backlinks are generated at build time from typed `links` arrays.
- Orphan note definition:
  - zero inbound and zero outbound valid links.
- Policy:
  - Orphans are allowed only with `status: seed`.
  - Orphans with `status: evergreen` fail QA checks.

## Graph Data Contract (for downstream implementation)

Node shape:

```json
{
  "id": "ZK-20260712-0930-linking-semantics",
  "title": "Linking Semantics In Knowledge Systems",
  "type": "permanent",
  "theme": "knowledge-systems",
  "tags": ["zettelkasten", "knowledge-graph"],
  "status": "evergreen"
}
```

Edge shape:

```json
{
  "source": "ZK-20260712-0930-linking-semantics",
  "target": "ZK-20260712-1015-backlink-policy",
  "type": "supports"
}
```

## Out of Scope (Work Item 1)

- Graph UI visual design and interaction implementation
- Search engine algorithm and indexing implementation
- Site styling/theme decisions

## Acceptance Checklist

- Site map covers onboarding and deep exploration use-cases.
- Every content type has explicit purpose and required metadata.
- Link semantics are finite, typed, and machine-readable.
- Naming and ID conventions enable deterministic builds.
- Lifecycle and governance rules reduce content drift.
- Downstream tasks can implement without architecture ambiguity.

## Immediate Next Docs

1. `docs/phase-5/content-model-v1.md`
2. `docs/phase-5/graph-data-spec-v1.md`
3. `docs/phase-5/authoring-workflow.md`
