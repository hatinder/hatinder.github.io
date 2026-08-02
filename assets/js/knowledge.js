(function () {
  function $(id) {
    return document.getElementById(id);
  }

  function noteUrl(id) {
    return `note.html?id=${encodeURIComponent(id)}`;
  }

  async function loadJson(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Failed to load ${path}`);
    return res.json();
  }

  function esc(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  async function initNotes() {
    const target = $("knowledgeNotesList");
    if (!target) return;
    const data = await loadJson("data/knowledge/notes.json");
    target.innerHTML = data.notes
      .map(
        (n) =>
          `<article class="box"><h3><a href="${noteUrl(n.id)}">${esc(n.title)}</a></h3><p>${esc(n.summary)}</p><p><strong>Type:</strong> ${esc(n.type)} | <strong>Theme:</strong> ${esc(n.theme)}</p><p><a href="${noteUrl(n.id)}">Open note page</a></p></article>`,
      )
      .join("");
  }

  async function initSearch() {
    const input = $("knowledgeSearchInput");
    const results = $("knowledgeSearchResults");
    if (!input || !results) return;

    const data = await loadJson("data/knowledge/search-index.json");
    const render = (items) => {
      if (!items.length) {
        results.innerHTML = "<p>No matching notes.</p>";
        return;
      }
      results.innerHTML = items
        .slice(0, 30)
        .map(
          (n) =>
            `<article class="box"><h3><a href="${noteUrl(n.id)}">${esc(n.title)}</a></h3><p>${esc(n.summary)}</p><p><strong>Tags:</strong> ${esc((n.tags || []).join(", "))}</p><p><a href="${noteUrl(n.id)}">Open note page</a></p></article>`,
        )
        .join("");
    };

    render(data.items);
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) return render(data.items);
      const filtered = data.items.filter((x) => x.searchText.includes(q));
      render(filtered);
    });
  }

  async function initGraph() {
    const canvas = $("knowledgeGraph");
    if (!canvas || typeof vis === "undefined") return;

    const [graph, notes] = await Promise.all([
      loadJson("data/knowledge/graph.json"),
      loadJson("data/knowledge/notes.json"),
    ]);

    const themeFilter = $("graphThemeFilter");
    const typeFilter = $("graphTypeFilter");
    const queryFilter = $("graphQueryFilter");
    const notePanel = $("graphNotePanel");
    const panelContent = $("graphNotePanelContent");
    const panelClose = $("graphNotePanelClose");
    const fullscreenBtn = $("graphFullscreenFab");
    const graphShell = $("graphShell");

    const noteMap = new Map(notes.notes.map((n) => [n.id, n]));

    const allNodes = graph.nodes.map((n) => ({
      id: n.id,
      label: n.title,
      group: n.type,
      title: n.summary || n.title,
      theme: n.theme || "",
    }));

    const allEdges = graph.edges.map((e, idx) => ({
      id: `${e.source}-${e.target}-${idx}`,
      from: e.source,
      to: e.target,
      arrows: "to",
    }));

    const themes = [...new Set(allNodes.map((n) => n.theme).filter(Boolean))];
    const types = [...new Set(allNodes.map((n) => n.group).filter(Boolean))];

    if (themeFilter)
      themeFilter.innerHTML =
        '<option value="">All themes</option>' +
        themes
          .map((t) => `<option value="${esc(t)}">${esc(t)}</option>`)
          .join("");
    if (typeFilter)
      typeFilter.innerHTML =
        '<option value="">All types</option>' +
        types
          .map((t) => `<option value="${esc(t)}">${esc(t)}</option>`)
          .join("");

    const nodeDs = new vis.DataSet(allNodes);
    const edgeDs = new vis.DataSet(allEdges);

    // Obsidian-inspired vis-network options
    const network = new vis.Network(
      canvas,
      { nodes: nodeDs, edges: edgeDs },
      {
        interaction: { hover: true, tooltipDelay: 150, hideEdgesOnDrag: true },
        physics: {
          stabilization: { iterations: 200 },
          barnesHut: {
            gravitationalConstant: -8000,
            springLength: 120,
            damping: 0.12,
          },
        },
        nodes: {
          shape: "dot",
          size: 12,
          font: { size: 11, color: "#c9d1d9", face: "sans-serif" },
          borderWidth: 0,
          shadow: { enabled: true, size: 10, color: "rgba(100,160,255,0.35)" },
        },
        edges: {
          width: 1.2,
          color: {
            color: "rgba(200,210,230,0.18)",
            highlight: "rgba(88,166,255,0.75)",
          },
          smooth: { type: "continuous" },
          font: { size: 0 },
        },
        groups: {
          permanent: {
            color: {
              background: "#4fc3f7",
              border: "#4fc3f7",
              highlight: { background: "#81d4fa", border: "#81d4fa" },
            },
            shadow: { color: "rgba(79,195,247,0.5)" },
          },
          literature: {
            color: {
              background: "#81c784",
              border: "#81c784",
              highlight: { background: "#a5d6a7", border: "#a5d6a7" },
            },
            shadow: { color: "rgba(129,199,132,0.5)" },
          },
          project: {
            color: {
              background: "#ef9a9a",
              border: "#ef9a9a",
              highlight: { background: "#ffcdd2", border: "#ffcdd2" },
            },
            shadow: { color: "rgba(239,154,154,0.5)" },
          },
          moc: {
            color: {
              background: "#ce93d8",
              border: "#ce93d8",
              highlight: { background: "#e1bee7", border: "#e1bee7" },
            },
            shadow: { color: "rgba(206,147,216,0.5)" },
          },
          theme: {
            color: {
              background: "#ffb74d",
              border: "#ffb74d",
              highlight: { background: "#ffe0b2", border: "#ffe0b2" },
            },
          },
        },
      },
    );

    // Filters
    function applyFilters() {
      const theme = themeFilter ? themeFilter.value : "";
      const type = typeFilter ? typeFilter.value : "";
      const query = queryFilter ? queryFilter.value.trim().toLowerCase() : "";
      const allowed = new Set(
        allNodes
          .filter(
            (n) =>
              (!theme || n.theme === theme) &&
              (!type || n.group === type) &&
              (!query || n.label.toLowerCase().includes(query)),
          )
          .map((n) => n.id),
      );
      nodeDs.clear();
      edgeDs.clear();
      nodeDs.add(allNodes.filter((n) => allowed.has(n.id)));
      edgeDs.add(
        allEdges.filter((e) => allowed.has(e.from) && allowed.has(e.to)),
      );
    }
    [themeFilter, typeFilter, queryFilter].forEach((el) => {
      if (el) {
        el.addEventListener("input", applyFilters);
        el.addEventListener("change", applyFilters);
      }
    });

    // Node click: open Obsidian-style slide-in panel
    network.on("selectNode", (params) => {
      const id = params.nodes[0];
      const n = noteMap.get(id);
      if (!n || !notePanel || !panelContent) return;
      panelContent.innerHTML = `
        <h3><a href="${noteUrl(n.id)}">${esc(n.title)}</a></h3>
        <p>${esc(n.summary || "")}</p>
        <p><strong>${esc(n.type || "")}</strong>&ensp;&middot;&ensp;${esc(n.theme || "")}</p>
        <div>${(n.tags || []).map((t) => `<span class="graph-tag">${esc(t)}</span>`).join("")}</div>
        <a href="${noteUrl(n.id)}" class="graph-open-btn">Open note &rarr;</a>`;
      notePanel.classList.add("visible");
    });

    network.on("deselectNode", () => {
      if (notePanel) notePanel.classList.remove("visible");
    });

    if (panelClose)
      panelClose.addEventListener("click", () => {
        if (notePanel) notePanel.classList.remove("visible");
      });

    // Double-click: navigate directly
    network.on("doubleClick", (params) => {
      const id = params.nodes && params.nodes[0];
      if (!id) return;
      const n = noteMap.get(id);
      if (n) window.open(noteUrl(n.id), "_blank", "noopener");
    });

    // Fullscreen FAB: position to the RIGHT of the existing sidebar toggle
    if (fullscreenBtn && graphShell) {
      const positionFab = () => {
        const toggle = document.querySelector("#sidebar .toggle");
        if (!toggle) {
          fullscreenBtn.style.display = "none";
          return;
        }
        const r = toggle.getBoundingClientRect();
        fullscreenBtn.style.display = "block";
        // Place FAB just to the RIGHT of the three-bar toggle
        fullscreenBtn.style.left = `${Math.round(r.right + 6)}px`;
        fullscreenBtn.style.top = `${Math.round(r.top + (r.height - 32) / 2)}px`;
      };

      fullscreenBtn.addEventListener("click", async () => {
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await graphShell.requestFullscreen();
        } catch (e) {
          console.warn("Fullscreen unavailable", e);
        }
      });

      document.addEventListener("fullscreenchange", () => {
        fullscreenBtn.textContent = document.fullscreenElement
          ? "\u29c8"
          : "\u26f6";
        positionFab();
        setTimeout(() => network.fit({ animation: { duration: 300 } }), 60);
      });

      // Retry until sidebar (loaded async) injects the toggle
      let tries = 0;
      const poll = setInterval(() => {
        positionFab();
        tries += 1;
        if (document.querySelector("#sidebar .toggle") || tries > 20)
          clearInterval(poll);
      }, 150);

      window.addEventListener("resize", positionFab);
    }
  }

  async function initNotePage() {
    const host = $("knowledgeNoteView");
    if (!host) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (!id) {
      host.innerHTML = "<p>Missing note id.</p>";
      return;
    }

    const data = await loadJson("data/knowledge/notes.json");
    const note = data.notes.find((n) => n.id === id);
    if (!note) {
      host.innerHTML = `<p>Note not found for id: ${esc(id)}</p>`;
      return;
    }

    host.innerHTML = `
      <article>
        <h2>${esc(note.title)}</h2>
        <div class="note-meta">
          <span><strong>Theme:</strong> ${esc(note.theme || "")}</span>
          <span><strong>Type:</strong> ${esc(note.type || "")}</span>
          <span><strong>Status:</strong> ${esc(note.status || "")}</span>
          <span>${(note.tags || []).map((t) => `<span class="note-tag">${esc(t)}</span>`).join("")}</span>
        </div>
        ${note.summary ? `<p style="font-size:1.05em;color:#555;border-left:4px solid #0066cc;padding-left:12px;margin-bottom:1.5em">${esc(note.summary)}</p>` : ""}
        <div class="note-body">${typeof marked !== "undefined" ? marked.parse(note.body || "") : `<pre>${esc(note.body || "")}</pre>`}</div>
      </article>
    `;
  }

  window.KnowledgePages = { initNotes, initSearch, initGraph, initNotePage };
})();
