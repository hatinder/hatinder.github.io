import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, "content");
const OUT_DIR = path.join(ROOT, "data", "knowledge");

const ALLOWED_EDGE_TYPES = new Set([
  "supports",
  "elaborates",
  "contrasts",
  "applies-to",
  "references",
]);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

function parseScalar(value) {
  if (value === "true") return true;
  if (value === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  if (value.startsWith("[") && value.endsWith("]")) {
    const inside = value.slice(1, -1).trim();
    if (!inside) return [];
    return inside.split(",").map((s) => s.trim().replace(/^['"]|['"]$/g, ""));
  }
  return value;
}

function parseFrontMatter(content) {
  if (!content.startsWith("---\n")) return { fm: {}, body: content };
  const end = content.indexOf("\n---\n", 4);
  if (end === -1) return { fm: {}, body: content };

  const block = content.slice(4, end);
  const body = content.slice(end + 5).trim();
  const lines = block.split("\n");

  const fm = {};
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    if (!raw.trim()) {
      i += 1;
      continue;
    }

    const keyMatch = raw.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!keyMatch) {
      i += 1;
      continue;
    }

    const key = keyMatch[1];
    const rest = keyMatch[2];

    if (rest) {
      fm[key] = parseScalar(rest.trim());
      i += 1;
      continue;
    }

    // Parse list blocks.
    const list = [];
    i += 1;
    while (i < lines.length && /^\s+-\s+/.test(lines[i])) {
      const itemLine = lines[i].replace(/^\s+-\s+/, "");
      if (itemLine.includes(":")) {
        const obj = {};
        const [k, ...v] = itemLine.split(":");
        obj[k.trim()] = parseScalar(v.join(":").trim());
        i += 1;
        while (i < lines.length && /^\s{4,}[A-Za-z0-9_-]+:/.test(lines[i])) {
          const nested = lines[i].trim();
          const [nk, ...nv] = nested.split(":");
          obj[nk.trim()] = parseScalar(nv.join(":").trim());
          i += 1;
        }
        list.push(obj);
      } else {
        list.push(parseScalar(itemLine.trim()));
        i += 1;
      }
    }
    fm[key] = list;
  }

  return { fm, body };
}

function toSearchText(note) {
  return [
    note.title || "",
    note.summary || "",
    (note.tags || []).join(" "),
    note.body || "",
    note.theme || "",
  ]
    .join(" ")
    .toLowerCase();
}

function build() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const files = walk(CONTENT_ROOT).filter(
    (f) => !f.includes("/content/templates/"),
  );
  const notes = [];
  const mocs = [];
  const themes = [];

  for (const file of files) {
    const raw = fs.readFileSync(file, "utf8");
    const { fm, body } = parseFrontMatter(raw);
    if (!fm.id || !fm.title) continue;

    const relPath = path.relative(ROOT, file).replace(/\\/g, "/");
    const payload = {
      ...fm,
      body,
      path: relPath,
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      links: Array.isArray(fm.links) ? fm.links : [],
    };

    if (fm.type === "moc") mocs.push(payload);
    else if (fm.type === "theme") themes.push(payload);
    else notes.push(payload);
  }

  const allById = new Map();
  [...notes, ...mocs, ...themes].forEach((n) => allById.set(n.id, n));

  const validationErrors = [];
  const nodes = [...notes, ...mocs, ...themes].map((n) => ({
    id: n.id,
    title: n.title,
    type: n.type,
    theme: n.theme || null,
    status: n.status || null,
    tags: n.tags || [],
    summary: n.summary || "",
    path: n.path,
  }));

  const edges = [];
  const inboundCount = new Map(nodes.map((n) => [n.id, 0]));
  const outboundCount = new Map(nodes.map((n) => [n.id, 0]));

  for (const n of [...notes, ...mocs, ...themes]) {
    for (const link of n.links || []) {
      if (!link.target || !link.type) {
        validationErrors.push(`Invalid link in ${n.id}: missing target/type`);
        continue;
      }
      if (n.id === link.target) {
        validationErrors.push(`Self-link found in ${n.id}`);
        continue;
      }
      if (!ALLOWED_EDGE_TYPES.has(link.type)) {
        validationErrors.push(`Invalid link type '${link.type}' in ${n.id}`);
        continue;
      }
      if (!allById.has(link.target)) {
        validationErrors.push(`Broken link: ${n.id} -> ${link.target}`);
        continue;
      }

      edges.push({ source: n.id, target: link.target, type: link.type });
      outboundCount.set(n.id, (outboundCount.get(n.id) || 0) + 1);
      inboundCount.set(link.target, (inboundCount.get(link.target) || 0) + 1);
    }
  }

  for (const n of notes) {
    if (
      n.status === "evergreen" &&
      (inboundCount.get(n.id) || 0) === 0 &&
      (outboundCount.get(n.id) || 0) === 0
    ) {
      validationErrors.push(`Evergreen orphan note: ${n.id}`);
    }
  }

  const searchIndex = notes.map((n) => ({
    id: n.id,
    title: n.title,
    summary: n.summary || "",
    tags: n.tags || [],
    type: n.type,
    theme: n.theme || "",
    path: n.path,
    searchText: toSearchText(n),
  }));

  fs.writeFileSync(
    path.join(OUT_DIR, "graph.json"),
    JSON.stringify({ nodes, edges }, null, 2),
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "notes.json"),
    JSON.stringify({ notes }, null, 2),
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "themes.json"),
    JSON.stringify({ themes }, null, 2),
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "mocs.json"),
    JSON.stringify({ mocs }, null, 2),
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "search-index.json"),
    JSON.stringify({ items: searchIndex }, null, 2),
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "validation.json"),
    JSON.stringify({ errors: validationErrors }, null, 2),
  );

  console.log(
    `Built knowledge data: ${nodes.length} nodes, ${edges.length} edges, ${searchIndex.length} searchable notes.`,
  );
  if (validationErrors.length > 0) {
    console.log("Validation warnings:");
    for (const err of validationErrors) console.log(`- ${err}`);
  }
}

build();
