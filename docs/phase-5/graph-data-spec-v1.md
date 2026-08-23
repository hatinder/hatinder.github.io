# Graph Data Spec v1

## Node Schema
```json
{
  "id": "ZK-20260712-0900-linking-semantics",
  "title": "Linking Semantics",
  "type": "permanent",
  "theme": "knowledge-systems",
  "status": "evergreen",
  "tags": ["zettelkasten", "backlinks"],
  "summary": "Typed links make graph traversal meaningful.",
  "path": "content/notes/permanent/ZK-20260712-0900-linking-semantics.md"
}
```

## Edge Schema
```json
{
  "source": "ZK-20260712-0900-linking-semantics",
  "target": "ZK-20260712-0905-backlink-policy",
  "type": "supports"
}
```

## Output Files
- `graph.json`: `{ nodes: [], edges: [] }`
- `notes.json`: flat note payloads for listing UIs.
- `search-index.json`: denormalized text index for client-side search.
- `mocs.json`: MOC-focused navigation payload.

## Performance Targets
- initial payload under 250KB for first release.
- graph page interactive in under 2s on desktop for <= 500 nodes.
