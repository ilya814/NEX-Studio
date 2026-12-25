import { showEditor, changed, currentProject, notify } from "./editor-utils.js";
import { COMPONENTS } from "../data/data-catalog.js";
import { MODULE as MAINBOARD } from "../electronics/mainboard.js";
import { makeConnection, validateConnections } from "../electronics/connection-system.js";
import { drawCircuitLayer } from "../electronics/circuit-editor.js";

const BOARD = { width: 900, height: 620 };
const LAYERS = ["PCB", "Chips", "Connectors", "Mechanisch"];

export function render(container) {
  let items = [...(currentProject()?.data?.electronics || [])];
  let connections = [...(currentProject()?.data?.connections || [])];
  let selected = null, drag = null, category = "Alles", query = "";
  let layerFilter = "Alles", activeLayer = "Chips", wireMode = false, wireStart = null;
  let snap = true, showPins = true;
  if (!items.some(item => item.type === "mainboard" || item.id === "mainboard")) {
    items.unshift({ ...MAINBOARD, id: crypto.randomUUID(), type: "mainboard", x: 290, y: 95, rotation: 0, layer: "PCB", locked: false });
  }
  items = items.map((item, index) => ({ layer: item.layer || (index === 0 ? "PCB" : "Chips"), locked: false, ...item }));
  connections = connections.map(c => ({ ...c, fromPin: c.fromPin || "right", toPin: c.toPin || "left", kind: c.kind || "Signal", color: c.color || "#56b4f5" }));

  showEditor(container, "Elektronica & NEX Mainboard", "Ontwerp je smartphone-elektronica: plaats onderdelen, verbind aansluitpunten en beheer PCB-lagen.", `
    <div class="electronics-toolbar">
      <input id="part-search" placeholder="Zoek hardware…" aria-label="Zoek component">
      <select id="part-category"><option>Alle categorieën</option>${[...new Set(COMPONENTS.map(p => p.group))].map(group => `<option>${group}</option>`).join("")}</select>
      <select id="layer-filter"><option>Alle lagen</option>${LAYERS.map(layer => `<option>${layer}</option>`).join("")}</select>
      <button class="tool-button" id="wire-mode">Verbinding maken</button>
      <button class="tool-button" id="snap-mode">Raster: aan</button>
      <button class="tool-button" id="pins-mode">Pinnen: aan</button>
      <button class="tool-button" id="rotate">Draaien 90°</button>
      <button class="tool-button" id="duplicate">Dupliceren</button>
      <button class="tool-button" id="delete">Verwijderen</button>
    </div>
    <div class="electronics-layout">
      <aside class="electronics-panel">
        <div class="electronics-panel-head"><h2>Componenten</h2><span id="catalog-count"></span></div>
        <p class="electronics-hint">Klik op een onderdeel om het op de actieve laag te plaatsen.</p>
        <div id="catalog" class="component-catalog"></div>
      </aside>
      <section class="electronics-center">
        <div class="board-heading"><div><b>NEX MAINBOARD</b><small id="active-layer-label">Actieve laag: Chips</small></div><span id="board-count">0 componenten</span></div>
        <div class="electronics-board-wrap"><div class="electronics-board" id="board" style="width:${BOARD.width}px;height:${BOARD.height}px"><div class="board-label">NEX · MAINBOARD · TOP VIEW</div></div></div>
        <div class="electronics-status" id="electronics-status">Klaar. Selecteer een component of voeg hardware toe.</div>
        <div class="electronics-layerbar"><b>Lagen</b><div id="layer-buttons">${LAYERS.map(layer => `<button class="layer-button ${layer === activeLayer ? "active" : ""}" data-layer="${layer}">${layer}</button>`).join("")}</div></div>
      </section>
      <aside class="electronics-panel electronics-inspector">
        <h2>Eigenschappen</h2><p id="selection-label">Geen selectie</p>
        <label>Naam</label><input id="part-name" maxlength="70" disabled>
        <div class="inspector-grid">
          <div><label>Positie X</label><input id="part-x" type="number" min="0" max="${BOARD.width}"></div>
          <div><label>Positie Y</label><input id="part-y" type="number" min="0" max="${BOARD.height}"></div>
          <div><label>Breedte</label><input id="part-w" type="number" min="12" max="500"></div>
          <div><label>Hoogte</label><input id="part-h" type="number" min="12" max="500"></div>
        </div>
        <label>PCB-laag</label><select id="part-layer">${LAYERS.map(layer => `<option>${layer}</option>`).join("")}</select>
        <label>Voedingsspanning / type</label><input id="part-voltage" maxlength="40">
        <div id="part-info" class="spec-info"></div>
        <button class="tool-button primary" id="apply">Wijzigingen toepassen</button>
        <button class="tool-button" id="lock-part">Vergrendelen</button>
        <div class="circuit-check"><h3>Verbindingen</h3><p id="connection-count">0 verbindingen</p><label>Nieuw verbindingstype</label><select id="wire-kind"><option>Signal</option><option>Power</option><option>Data</option><option>Ground</option></select><button class="tool-button" id="check-circuit">Controleer circuit</button><p id="circuit-result" aria-live="polite">Nog niet gecontroleerd</p></div>
      </aside>
    </div>`);

  const board = container.querySelector("#board"), catalog = container.querySelector("#catalog");
  const el = id => container.querySelector("#" + id);
  const save = () => changed({ electronics: items, connections });
  const selectedItem = () => items.find(item => item.id === selected);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  const pinPoint = (item, side) => {
    const points = { top:[item.x + item.w / 2, item.y], right:[item.x + item.w, item.y + item.h / 2], bottom:[item.x + item.w / 2, item.y + item.h], left:[item.x, item.y + item.h / 2] };
    return points[side] || points.right;
  };

  function drawCatalog() {
    catalog.innerHTML = "";
    const matches = COMPONENTS.filter(p =>
      (category === "Alles" || category === "Alle categorieën" || p.group === category) &&
      (layerFilter === "Alles" || layerFilter === "Alle lagen" || (p.layer || "Chips") === layerFilter) &&
      `${p.name} ${p.group} ${p.description}`.toLowerCase().includes(query.toLowerCase())
    );
    el("catalog-count").textContent = matches.length;
    matches.forEach(part => {
      const button = document.createElement("button");
      button.className = "catalog-item";
      button.innerHTML = `<span class="catalog-swatch" style="background:${esc(part.color)}"></span><span><b>${esc(part.name)}</b><small>${esc(part.group)}</small></span><span>+</span>`;
      button.addEventListener("click", () => addPart(part));
      catalog.append(button);
    });
    if (!matches.length) catalog.textContent = "Geen onderdelen gevonden.";
  }

  function addPart(part) {
    const layer = part.layer || activeLayer;
    const item = { ...part, id: crypto.randomUUID(), type: part.id, x: 70 + (items.length * 31) % 650, y: 65 + (items.length * 37) % 450, rotation: 0, layer, locked: false };
    if (snap) { item.x = Math.round(item.x / 8) * 8; item.y = Math.round(item.y / 8) * 8; }
    items.push(item); selected = item.id; draw(); save();
    el("electronics-status").textContent = part.name + " toegevoegd aan laag " + layer + ".";
  }

  function updateInspector() {
    const part = selectedItem();
    el("selection-label").textContent = part ? "Geselecteerd: " + part.name : "Geen selectie";
    for (const [key, id] of [["name","part-name"],["x","part-x"],["y","part-y"],["w","part-w"],["h","part-h"],["layer","part-layer"],["voltage","part-voltage"]]) {
      el(id).value = part?.[key] ?? "";
      if (["part-x","part-y","part-w","part-h","part-name","part-voltage","part-layer"].includes(id)) el(id).disabled = !part || (part.type === "mainboard" && ["part-x","part-y","part-w","part-h"].includes(id));
    }
    el("part-info").innerHTML = part ? `<b>${esc(part.group || "Hardware")}</b><p>${esc(part.description || "")}</p><small>Fysieke pinnen: ${esc(part.pins ?? "—")} · Type: ${esc(part.voltage || "Niet opgegeven")}</small>` : "";
    el("lock-part").textContent = part?.locked ? "Ontgrendelen" : "Vergrendelen";
    el("lock-part").disabled = !part;
  }

  function renderConnections() {
    drawCircuitLayer(board, items, connections);
    el("connection-count").textContent = connections.length + " verbindingen";
    el("board-count").textContent = items.length + " onderdelen · " + connections.length + " verbindingen";
  }

  function draw() {
    board.querySelectorAll(".electronics-component,.electronics-pin").forEach(node => node.remove());
    const visibleItems = items.filter(item => layerFilter === "Alles" || layerFilter === "Alle lagen" || item.layer === layerFilter);
    visibleItems.forEach(item => {
      const node = document.createElement("button");
      node.className = "electronics-component" + (selected === item.id ? " selected" : "") + (item.locked ? " locked" : "");
      node.textContent = item.name; node.title = item.name;
      node.style.cssText = `left:${item.x}px;top:${item.y}px;width:${item.w}px;height:${item.h}px;background:${item.color};transform:rotate(${item.rotation || 0}deg)`;
      node.addEventListener("pointerdown", event => {
        if (event.button !== 0 || wireMode || item.locked) return;
        event.preventDefault(); selected = item.id;
        drag = { item, sx:event.clientX, sy:event.clientY, ox:item.x, oy:item.y };
        node.setPointerCapture(event.pointerId); updateInspector(); drawSelection();
      });
      node.addEventListener("pointermove", event => {
        if (!drag || drag.item !== item) return;
        const scale = board.getBoundingClientRect().width / BOARD.width;
        let x = drag.ox + (event.clientX - drag.sx) / scale;
        let y = drag.oy + (event.clientY - drag.sy) / scale;
        if (snap) { x = Math.round(x / 8) * 8; y = Math.round(y / 8) * 8; }
        item.x = Math.max(0, Math.min(BOARD.width - item.w, x));
        item.y = Math.max(0, Math.min(BOARD.height - item.h, y));
        node.style.left = item.x + "px"; node.style.top = item.y + "px";
        renderConnections();
      });
      node.addEventListener("pointerup", () => { if (drag?.item === item) { drag = null; save(); draw(); } });
      board.append(node);
      if (showPins && item.type !== "mainboard") {
        ["top","right","bottom","left"].forEach(side => {
          const pin = document.createElement("button");
          pin.className = "electronics-pin pin-" + side;
          pin.title = item.name + " · " + side + " aansluiting";
          pin.setAttribute("aria-label", pin.title);
          pin.style.left = (side === "left" ? item.x - 5 : side === "right" ? item.x + item.w - 5 : item.x + item.w / 2 - 5) + "px";
          pin.style.top = (side === "top" ? item.y - 5 : side === "bottom" ? item.y + item.h - 5 : item.y + item.h / 2 - 5) + "px";
          pin.addEventListener("click", event => { event.stopPropagation(); handlePin(item, side); });
          board.append(pin);
        });
      }
    });
    renderConnections(); updateInspector(); updateLayerUI();
  }

  function drawSelection() {
    board.querySelectorAll(".electronics-component").forEach(node => node.classList.toggle("selected", node.title === selectedItem()?.name));
  }

  function handlePin(item, side) {
    if (!wireMode) { selected = item.id; updateInspector(); return; }
    if (!wireStart) {
      wireStart = { componentId:item.id, pin:side };
      selected = item.id;
      el("electronics-status").textContent = "Startaansluiting: " + item.name + " (" + side + "). Kies nu een tweede aansluiting.";
      updateInspector(); drawSelection(); return;
    }
    if (wireStart.componentId === item.id && wireStart.pin === side) {
      wireStart = null; el("electronics-status").textContent = "Verbinding geannuleerd."; return;
    }
    const duplicate = connections.some(c =>
      (c.from === wireStart.componentId && c.fromPin === wireStart.pin && c.to === item.id && c.toPin === side) ||
      (c.to === wireStart.componentId && c.toPin === wireStart.pin && c.from === item.id && c.fromPin === side)
    );
    if (duplicate) { notify("Deze aansluiting is al verbonden."); wireStart = null; return; }
    connections.push(makeConnection(wireStart.componentId, item.id, wireStart.pin, side, el("wire-kind").value));
    wireStart = null; save(); draw();
    el("electronics-status").textContent = "Verbinding opgeslagen.";
  }

  function updateLayerUI() {
    el("active-layer-label").textContent = "Actieve laag: " + activeLayer;
    container.querySelectorAll("[data-layer]").forEach(button => button.classList.toggle("active", button.dataset.layer === activeLayer));
  }

  el("part-search").addEventListener("input", event => { query = event.target.value; drawCatalog(); });
  el("part-category").addEventListener("change", event => { category = event.target.value; drawCatalog(); });
  el("layer-filter").addEventListener("change", event => { layerFilter = event.target.value; drawCatalog(); draw(); });
  el("layer-buttons").addEventListener("click", event => {
    const button = event.target.closest("[data-layer]"); if (!button) return;
    activeLayer = button.dataset.layer; layerFilter = "Alles"; el("layer-filter").value = "Alle lagen"; drawCatalog(); updateLayerUI();
  });
  el("wire-mode").addEventListener("click", () => {
    wireMode = !wireMode; wireStart = null;
    el("wire-mode").classList.toggle("active", wireMode);
    el("wire-mode").textContent = wireMode ? "Verbindingsmodus: aan" : "Verbinding maken";
    el("electronics-status").textContent = wireMode ? "Klik op een geel aansluitpunt en daarna op een tweede aansluitpunt." : "Verbindingsmodus uit.";
  });
  el("snap-mode").addEventListener("click", () => { snap = !snap; el("snap-mode").textContent = "Raster: " + (snap ? "aan" : "uit"); el("snap-mode").classList.toggle("active", snap); });
  el("pins-mode").addEventListener("click", () => { showPins = !showPins; el("pins-mode").textContent = "Pinnen: " + (showPins ? "aan" : "uit"); el("pins-mode").classList.toggle("active", showPins); draw(); });
  el("rotate").addEventListener("click", () => { const part = selectedItem(); if (!part) return notify("Selecteer eerst een onderdeel."); part.rotation = (part.rotation + 90) % 360; draw(); save(); });
  el("duplicate").addEventListener("click", () => {
    const part = selectedItem(); if (!part) return notify("Selecteer eerst een onderdeel.");
    const copy = { ...part, id:crypto.randomUUID(), x:Math.min(BOARD.width-part.w,part.x+32), y:Math.min(BOARD.height-part.h,part.y+32), locked:false };
    items.push(copy); selected = copy.id; draw(); save();
  });
  el("delete").addEventListener("click", () => {
    const part = selectedItem(); if (!part) return notify("Selecteer eerst een onderdeel.");
    if (part.type === "mainboard") return notify("Het hoofdmoederbord kan niet worden verwijderd.");
    items = items.filter(item => item.id !== selected);
    connections = connections.filter(c => c.from !== selected && c.to !== selected);
    selected = null; draw(); save();
  });
  el("apply").addEventListener("click", () => {
    const part = selectedItem(); if (!part) return;
    part.name = el("part-name").value.trim() || part.name;
    part.x = Math.max(0, Math.min(BOARD.width-part.w, Number(el("part-x").value) || part.x));
    part.y = Math.max(0, Math.min(BOARD.height-part.h, Number(el("part-y").value) || part.y));
    part.w = Math.max(12, Math.min(500, Number(el("part-w").value) || part.w));
    part.h = Math.max(12, Math.min(500, Number(el("part-h").value) || part.h));
    part.layer = el("part-layer").value; part.voltage = el("part-voltage").value.trim();
    draw(); save(); notify("Eigenschappen opgeslagen.");
  });
  el("lock-part").addEventListener("click", () => { const part = selectedItem(); if (!part) return; part.locked = !part.locked; draw(); save(); });
  el("check-circuit").addEventListener("click", () => {
    const results = validateConnections(items, connections);
    const invalid = results.filter(result => !result.valid).length;
    const duplicatePins = new Set(); let conflicts = 0;
    for (const connection of results.filter(result => result.valid)) {
      for (const key of [connection.from + ":" + connection.fromPin, connection.to + ":" + connection.toPin]) {
        if (duplicatePins.has(key)) conflicts++; else duplicatePins.add(key);
      }
    }
    el("circuit-result").textContent = invalid || conflicts
      ? invalid + " ongeldige verbinding(en), " + conflicts + " aansluitingsconflict(en)."
      : "Controle geslaagd: " + results.length + " verbinding(en), geen dubbele aansluitpunten of ontbrekende onderdelen.";
    el("electronics-status").textContent = "Circuitcontrole voltooid. Dit is een ontwerpcontrole, geen elektrische simulatie.";
  });

  drawCatalog(); draw(); save();
}
