# Local Testing Guide

## 1. Rebuild markdown-driven data

Run from repository root:

```bash
node scripts/build_knowledge.mjs
```

Expected output:

- 25 nodes
- 39 edges
- 20 searchable notes
- validation errors array is empty in `data/knowledge/validation.json`

## 2. Start a local static server

Use any static server. Examples:

```bash
python3 -m http.server 8080
```

or

```bash
npx serve .
```

## 3. Open and test pages

- `http://localhost:8080/start-here.html`
- `http://localhost:8080/notes.html`
- `http://localhost:8080/mocs.html`
- `http://localhost:8080/themes.html`
- `http://localhost:8080/search.html`
- `http://localhost:8080/graph.html`

## 4. Verify behavior

- notes list loads from markdown-generated JSON.
- search filters in real time.
- graph renders and supports theme/type/title filtering.
- selecting a graph node shows note details.

## 5. Privacy check

- no additional analytics scripts were added in this workstream.
- existing consent-gated analytics behavior remains controlled by `assets/js/main.js`.
