import { showEditor, changed, currentProject, notify } from "./editor-utils.js";
import { COMPONENTS } from "../data/data-catalog.js";
import { MODULE as MAINBOARD } from "../electronics/mainboard.js";
import { makeConnection, validateConnections } from "../electronics/connection-system.js";
import { drawCircuitLayer } from "../electronics/circuit-editor.js";
import { createMainboard, normalizeMainboard } from "../mainboard/mainboard-core.js";
import { BUS_TYPES, createBus } from "../mainboard/mainboard-buses.js";
import { validateMainboard } from "../mainboard/mainboard-validation.js";
import { POWER_RAILS } from "../mainboard/mainboard-power.js";
import { saveMainboard, readMainboard } from "../mainboard/mainboard-storage.js";
import { exportMainboard } from "../mainboard/mainboard-export.js";
import { addPinDefinition, normalizePinDefinitions, validatePinDefinitions, PIN_ELECTRICAL_TYPES } from "../mainboard/mainboard-pin-manager.js";
import { createSchematicNet, buildSchematicDocument, validateSchematic, exportSchematic } from "../mainboard/mainboard-schematic.js";
import { createNexSocArchitecture, validateNexSocArchitecture } from "../soc/nex-soc-architecture.js";
import { createBatteryDesign, calculateBatteryDesign, validateBatteryDesign } from "../phone/battery-design.js";
import { createBatteryProtection, validateBatteryProtection } from "../phone/battery-protection.js";
import { createPowerBudget, calculatePowerBudget, validatePowerBudget } from "../phone/power-budget.js";

const BOARD = { width: 900, height: 620 };
const LAYERS = ["PCB", "Chips", "Connectors", "Mechanisch"];

export function render(container) {
  let items = [...(currentProject()?.data?.electronics || [])];
  let connections = [...(currentProject()?.data?.connections || [])];
  let mainboardConfig = normalizeMainboard(readMainboard(currentProject()) || currentProject()?.data?.mainboardConfig || createMainboard());
  let buses = [...(currentProject()?.data?.mainboardBuses || [])];
  let pinDefinitions = normalizePinDefinitions(currentProject()?.data?.mainboardPinDefinitions || {});
  let schematicNets = [...(currentProject()?.data?.mainboardSchematicNets || [])];
  let nexSocArchitecture = createNexSocArchitecture(currentProject()?.data?.nexSocArchitecture || {});
  let batteryDesign = createBatteryDesign(currentProject()?.data?.batteryDesign || {});
  let batteryProtection = createBatteryProtection(currentProject()?.data?.batteryProtection || {});
  let phonePowerBudget = createPowerBudget(currentProject()?.data?.phonePowerBudget || {});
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
      <button class="tool-button" id="jump-pin-manager">Pin Manager</button>
      <button class="tool-button" id="jump-schematic">Schematic Editor</button>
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
        <div class="mainboard-engineering">
          <section class="nex-soc-panel" id="nex-soc-architecture">
            <h3>NEX-SoC — eigen processorarchitectuur</h3>
            <p class="mb-note">NEX-64 is onze eigen architectuur in ontwerpfase. Dit is een architectuurspecificatie, nog geen werkende chip of elektrische simulatie.</p>
            <div class="nex-soc-summary" id="nex-soc-summary"></div>
            <h4>Registerbestand</h4>
            <div id="nex-soc-registers" class="nex-soc-registers"></div>
            <h4>Instructiecodering — NEX-ISA</h4>
            <div id="nex-soc-formats" class="nex-soc-formats"></div>
            <h4>Opcode-register</h4>
            <div class="nex-soc-opcode-wrap"><table class="nex-soc-opcode-table"><thead><tr><th>Opcode</th><th>Instructie</th><th>Formaat</th><th>Functie</th></tr></thead><tbody id="nex-soc-opcodes"></tbody></table></div>
            <h4>Interne processoropbouw — NEX-SoC</h4>
            <p class="mb-note">Eerste microarchitectuurvoorstel: één instructie tegelijk, met vijf pipelinefasen. Dit beschrijft de interne logica; het is nog geen transistorontwerp of timing-/stroomsimulatie.</p>
            <div id="nex-soc-microarchitecture" class="nex-soc-instructions"></div>
            <h4>Datapad en pipeline</h4>
            <div id="nex-soc-pipeline" class="nex-soc-formats"></div>
            <h4>Instructiegroepen</h4>
            <div id="nex-soc-instructions" class="nex-soc-instructions"></div>
            <p class="mb-note" id="nex-soc-notes"></p>
            <button class="tool-button" id="nex-soc-save">NEX-64 ontwerp opslaan</button>
            <button class="tool-button" id="nex-soc-validate">Controleer architectuur</button>
            <p id="nex-soc-status" aria-live="polite">Conceptarchitectuur geladen.</p>
          </section>
          <h3>NEX Mainboard configuratie</h3>
          <label>Moederbordnaam</label><input id="mb-name" maxlength="60">
          <div class="inspector-grid"><div><label>Breedte (mm)</label><input id="mb-width" type="number" min="20" max="300" step="0.1"></div><div><label>Hoogte (mm)</label><input id="mb-height" type="number" min="20" max="400" step="0.1"></div><div><label>PCB-lagen</label><input id="mb-layers" type="number" min="2" max="16" step="2"></div><div><label>Dikte (mm)</label><input id="mb-thickness" type="number" min="0.4" max="3.2" step="0.1"></div></div>
          <label>Substraat</label><select id="mb-substrate"><option>FR-4</option><option>Rogers</option><option>Polyimide</option><option>Aluminium PCB</option></select>
          <div class="inspector-grid"><div><label>Logica (V)</label><input id="mb-logic" type="number" min="0.5" max="5.5" step="0.1"></div><div><label>Ingang (V)</label><input id="mb-input" type="number" min="1" max="24" step="0.1"></div></div>
          <button class="tool-button" id="mb-save">Moederbordconfiguratie opslaan</button>
          <div class="mainboard-bus-tools"><h3>Databussen</h3><label>Bus-type</label><select id="mb-bus-type"></select><label>Verbinden met onderdeel</label><select id="mb-bus-target"></select><button class="tool-button" id="mb-add-bus">Bus toevoegen vanaf selectie</button><div id="mb-bus-list"></div></div>
          <div class="mainboard-power-tools"><h3>Voedingscontrole</h3><label>Voedingsrail</label><select id="mb-rail"></select><label>Ontworpen spanning (V)</label><input id="mb-rail-voltage" type="number" step="0.01" value="1.8"><button class="tool-button" id="mb-check-power">Controleer voedingsrail</button><p id="mb-power-result">Nog niet gecontroleerd</p></div>
          <button class="tool-button" id="mb-validate">Volledige moederbordcontrole</button><button class="tool-button primary" id="mb-export">Exporteer NEX netlist</button><p id="mb-validation-result" aria-live="polite">Moederbord nog niet gecontroleerd.</p>
          <div class="mainboard-pin-manager" id="mainboard-pin-manager">
            <h3>Pin Manager — echte pinbezetting</h3>
            <p class="mb-note">Leg per component de pinnummers, signaalnamen, elektrische richting en spanning vast. De standaard vier canvas-aansluitpunten zijn alleen visuele ankers.</p>
            <label>Component</label><select id="mb-pin-component"></select>
            <div id="mb-pin-list" class="mb-pin-list"></div>
            <div class="mb-pin-form">
              <label>Pinnummer</label><input id="mb-pin-number" type="number" min="1" step="1" value="1">
              <label>Signaalnaam</label><input id="mb-pin-name" maxlength="40" placeholder="bijv. VDD_CORE">
              <label>Elektrisch type</label><select id="mb-pin-type">${PIN_ELECTRICAL_TYPES.map(type=>"<option value=\""+type+"\">"+type+"</option>").join("")}</select>
              <label>Spanning (V)</label><input id="mb-pin-voltage" maxlength="20" placeholder="bijv. 1.8">
              <label>Functie / bus</label><input id="mb-pin-signal" maxlength="50" placeholder="bijv. I2C_SCL">
              <button class="tool-button" id="mb-pin-add">Pin toevoegen</button>
            </div>
            <p id="mb-pin-status" aria-live="polite">Nog geen pin geselecteerd.</p>
            <button class="tool-button" id="mb-pin-check">Controleer pinbezetting</button>
          </div>
          <div class="mainboard-schematic" id="mainboard-schematic">
            <h3>Schematic Editor — elektrische netten</h3>
            <p class="mb-note">Maak verbindingen tussen gedefinieerde componentpinnen. Een net wordt opgeslagen als schema-data; dit is nog geen SPICE-simulatie of gevalideerde elektrische PCB.</p>
            <label>Van component</label><select id="mb-net-from"></select>
            <label>Van pin</label><select id="mb-net-from-pin"></select>
            <label>Naar component</label><select id="mb-net-to"></select>
            <label>Naar pin</label><select id="mb-net-to-pin"></select>
            <label>Netnaam</label><input id="mb-net-name" maxlength="50" placeholder="bijv. I2C1_SCL">
            <label>Nettype</label><select id="mb-net-kind"><option>Signal</option><option>Power</option><option>Data</option><option>Ground</option></select>
            <button class="tool-button" id="mb-net-add">Verbinding aan schema toevoegen</button>
            <div id="mb-net-list" class="mb-pin-list"></div>
            <button class="tool-button" id="mb-schematic-check">Controleer schema</button>
            <button class="tool-button primary" id="mb-schematic-export">Exporteer schema JSON</button>
            <p id="mb-schematic-status" aria-live="polite">Nog geen schema-controle uitgevoerd.</p>
          </div>
          <section class="nex-battery-designer" id="nex-battery-designer">
            <h3>NEX Phone — Battery & Power Designer</h3>
            <p class="mb-note">Rekenmodel voor de voorlopige batterijconfiguratie. Waarden zijn ontwerpinputs, geen goedgekeurde cel- of laadlimieten.</p>
            <div class="inspector-grid">
              <div><label>Cellen in serie (S)</label><input id="bat-series" type="number" min="1" max="6" step="1"></div>
              <div><label>Parallelgroepen (P)</label><input id="bat-parallel" type="number" min="1" max="8" step="1"></div>
              <div><label>Capaciteit per cel (mAh)</label><input id="bat-capacity" type="number" min="1" step="1"></div>
              <div><label>Nominale celspanning (V)</label><input id="bat-cell-voltage" type="number" min="0.1" max="5" step="0.01"></div>
              <div><label>USB-C input (W)</label><input id="bat-usb-watts" type="number" min="1" max="240" step="1"></div>
              <div><label>Vermogenaandeel naar laden (%)</label><input id="bat-charge-share" type="number" min="0" max="100" step="1"></div>
              <div><label>Conversierendement (%)</label><input id="bat-efficiency" type="number" min="1" max="100" step="1"></div>
              <div><label>Max. laad-C-rate uit datasheet</label><input id="bat-max-c" type="number" min="0.01" step="0.01" placeholder="Nog niet bekend"></div>
            </div>
            <div class="nex-battery-results" id="battery-results"></div>
            <label class="nex-battery-check"><input id="bat-removable" type="checkbox"> Vervangbare batterij, zonder moederbord te demonteren</label>
            <label class="nex-battery-check"><input id="bat-poweroff" type="checkbox"> Telefoon moet uitgeschakeld zijn vóór verwijderen</label>
            <button class="tool-button primary" id="battery-save">Batterijontwerp opslaan</button>
            <button class="tool-button" id="battery-validate">Controleer batterijontwerp</button>
            <div id="battery-validation" aria-live="polite">Nog niet gecontroleerd.</div>
            <div class="nex-battery-protection">
              <h4>Battery Protection & Connector Designer</h4>
              <p class="mb-note">Leg de packbeveiliging, temperatuurbewaking en mechanische batterijconnector vast. Vul grenswaarden uitsluitend in op basis van gekozen component- en cel-datasheets.</p>
              <div class="inspector-grid">
                <div><label>Protection-IC / onderdeelnummer</label><input id="bp-protector" placeholder="TBD — datasheet vereist"></div>
                <div><label>Cell monitor / architectuur</label><input id="bp-monitor" placeholder="TBD"></div>
                <div><label>Overvoltage per cel (V)</label><input id="bp-ov" type="number" step="0.001" placeholder="Datasheet"></div>
                <div><label>Undervoltage per cel (V)</label><input id="bp-uv" type="number" step="0.001" placeholder="Datasheet"></div>
                <div><label>Pack overcurrentlimiet (A)</label><input id="bp-oc" type="number" step="0.1" placeholder="TBD"></div>
                <div><label>Temperatuursensoren</label><input id="bp-sensors" type="number" min="1" max="8" step="1"></div>
                <div><label>Laadtemperatuur min (°C)</label><input id="bp-charge-min" type="number" step="1"></div>
                <div><label>Laadtemperatuur max (°C)</label><input id="bp-charge-max" type="number" step="1"></div>
                <div><label>Ontlaadtemperatuur min (°C)</label><input id="bp-discharge-min" type="number" step="1"></div>
                <div><label>Ontlaadtemperatuur max (°C)</label><input id="bp-discharge-max" type="number" step="1"></div>
                <div><label>Connector onderdeelnummer</label><input id="bp-connector" placeholder="Nog niet geselecteerd"></div>
                <div><label>Connector continue stroom (A)</label><input id="bp-connector-current" type="number" step="0.1"></div>
                <div><label>Aantal connectorcontacten</label><input id="bp-contact-count" type="number" min="2" step="1"></div>
                <div><label>Fuel gauge onderdeelnummer</label><input id="bp-gauge" placeholder="Optioneel / TBD"></div>
              </div>
              <label>Pack-identificatie</label><select id="bp-pack-id"><option value="TBD">Nog te bepalen</option><option value="resistor-id">ID-weerstand</option><option value="one-wire">1-Wire identificatie</option><option value="i2c">I²C fuel gauge / pack data</option><option value="mechanical-only">Mechanische codering (geen elektronisch ID)</option></select>
              <label class="nex-battery-check"><input id="bp-short" type="checkbox"> Onafhankelijke kortsluitbeveiliging aanwezig</label>
              <label class="nex-battery-check"><input id="bp-keyed" type="checkbox"> Mechanisch gecodeerde connector</label>
              <label class="nex-battery-check"><input id="bp-recessed" type="checkbox"> Verzonken / beschermde contacten</label>
              <label class="nex-battery-check"><input id="bp-reverse" type="checkbox"> Omgekeerd plaatsen mechanisch onmogelijk</label>
              <label class="nex-battery-check"><input id="bp-removable" type="checkbox"> Vervangbaar zonder moederbord te demonteren</label>
              <label class="nex-battery-check"><input id="bp-hotswap" type="checkbox"> Hot-swap vereist (extra power-continuity-ontwerp nodig)</label>
              <button class="tool-button primary" id="bp-save">Sla beveiligingsontwerp op</button>
              <button class="tool-button" id="bp-validate">Controleer beveiliging & connector</button>
              <div id="bp-validation" aria-live="polite">Nog niet gecontroleerd.</div>
            </div>
            <div class="nex-power-budget">
              <h4>NEX Phone — System Power Budget</h4>
              <p class="mb-note">Voer per subsysteem gemiddelde en piekvermogens in op basis van datasheets of metingen. Lege kennis wordt niet vervangen door verzonnen waarden.</p>
              <label>Bruikbaar deel van batterij-energie (%)</label><input id="pb-usable" type="number" min="1" max="100" step="1">
              <div class="nex-power-budget-table" id="pb-loads"></div>
              <div class="nex-battery-results" id="pb-results"></div>
              <button class="tool-button" id="pb-validate">Controleer power budget</button>
              <button class="tool-button primary" id="pb-save">Sla power budget op</button>
              <div id="pb-validation" aria-live="polite">Nog geen power budget ingevoerd.</div>
            </div>
          </section>
        </div></div>
      </aside>
    </div>`);

  const board = container.querySelector("#board"), catalog = container.querySelector("#catalog");
  const el = id => container.querySelector("#" + id);
  const save = () => changed({ electronics: items, connections, mainboardConfig, mainboardBuses: buses, mainboardPinDefinitions: pinDefinitions, mainboardSchematicNets: schematicNets, nexSocArchitecture, batteryDesign, batteryProtection, phonePowerBudget });
  function syncMainboardFields() {
    for (const [id,key] of [["mb-name","name"],["mb-width","width"],["mb-height","height"],["mb-layers","layers"],["mb-thickness","thickness"],["mb-substrate","substrate"],["mb-logic","logicVoltage"],["mb-input","inputVoltage"]]) el(id).value = mainboardConfig[key];
  }
  function refreshBusTools() {
    const target=el("mb-bus-target"), old=target.value;
    target.innerHTML=items.filter(item=>item.id!==selected).map(item=>"<option value=\""+item.id+"\">"+esc(item.name)+"</option>").join("");
    if([...target.options].some(option=>option.value===old))target.value=old;
    el("mb-bus-list").innerHTML=buses.length?buses.map(bus=>{const a=items.find(item=>item.id===bus.from),b=items.find(item=>item.id===bus.to);return "<div class=\"mb-bus-row\"><span><b>"+esc(bus.type)+"</b><small>"+esc(a?.name||"Ontbreekt")+" ↔ "+esc(b?.name||"Ontbreekt")+"</small></span><button type=\"button\" data-remove-bus=\""+bus.id+"\">×</button></div>";}).join(""):"<small>Nog geen databussen gedefinieerd.</small>";
  }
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
    items.push(item);
    selected = item.id; draw(); save();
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
    refreshBusTools();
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
      node.textContent = item.name; node.title = item.name; node.dataset.componentId = item.id;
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
    board.querySelectorAll(".electronics-component").forEach(node => node.classList.toggle("selected", node.dataset.componentId === selected));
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
  el("mb-bus-type").innerHTML=BUS_TYPES.map(type=>"<option>"+type+"</option>").join("");
  el("mb-rail").innerHTML=POWER_RAILS.map(rail=>"<option value=\""+rail.name+"\">"+rail.name+" ("+rail.min+"–"+rail.max+" V)</option>").join("");
  el("mb-save").addEventListener("click", () => {
    mainboardConfig=normalizeMainboard({...mainboardConfig,name:el("mb-name").value.trim()||"NEX Mainboard",width:el("mb-width").value,height:el("mb-height").value,layers:el("mb-layers").value,thickness:el("mb-thickness").value,substrate:el("mb-substrate").value,logicVoltage:el("mb-logic").value,inputVoltage:el("mb-input").value});
    saveMainboard(mainboardConfig,items,buses); save(); syncMainboardFields(); notify("NEX Mainboard-configuratie opgeslagen.");
  });
  el("mb-add-bus").addEventListener("click", () => {
    if(!selected)return notify("Selecteer eerst het eerste onderdeel op het bord.");
    const target=el("mb-bus-target").value;
    if(!target)return notify("Voeg eerst een tweede onderdeel toe.");
    const type=el("mb-bus-type").value;
    buses.push(createBus({type,from:selected,to:target,name:type+" verbinding"}));
    saveMainboard(mainboardConfig,items,buses);refreshBusTools();notify(type+"-bus toegevoegd.");
  });
  el("mb-bus-list").addEventListener("click",event=>{const button=event.target.closest("[data-remove-bus]");if(!button)return;buses=buses.filter(bus=>bus.id!==button.dataset.removeBus);saveMainboard(mainboardConfig,items,buses);refreshBusTools();});
  el("mb-check-power").addEventListener("click",()=>{
    const rail=el("mb-rail").value,voltage=Number(el("mb-rail-voltage").value),spec=POWER_RAILS.find(item=>item.name===rail);
    const valid=Number.isFinite(voltage)&&voltage>=spec.min&&voltage<=spec.max;
    el("mb-power-result").textContent=valid?rail+": "+voltage+" V valt binnen de opgegeven ontwerplimieten.":rail+": "+voltage+" V valt buiten "+spec.min+"–"+spec.max+" V.";
    el("mb-power-result").className=valid?"mb-valid":"mb-invalid";
  });
  el("mb-validate").addEventListener("click",()=>{
    const result=validateMainboard({components:items,connections,buses,powerChecks:[{rail:el("mb-rail").value,voltage:el("mb-rail-voltage").value}]});
    el("mb-validation-result").innerHTML="<b>"+(result.valid?"Geen blokkerende fouten":"Controle gevonden")+"</b> · "+result.errors+" fouten · "+result.warnings+" waarschuwingen"+(result.issues.length?"<ul>"+result.issues.map(issue=>"<li class=\"mb-"+issue.level+"\">"+esc(issue.message)+"</li>").join("")+"</ul>":"");
  });
  el("mb-export").addEventListener("click",()=>{mainboardConfig=normalizeMainboard(mainboardConfig);exportMainboard(mainboardConfig,items,connections,buses);notify("NEX netlist geëxporteerd als JSON.");});
  function refreshPinManager(){
    const componentSelect=el("mb-pin-component"),old=componentSelect.value||selected;
    componentSelect.innerHTML=items.map(item=>"<option value=\""+item.id+"\">"+esc(item.name)+"</option>").join("");
    if(items.some(item=>item.id===old))componentSelect.value=old;
    const componentId=componentSelect.value,pins=pinDefinitions[componentId]||[];
    el("mb-pin-list").innerHTML=pins.length?pins.map(pin=>"<div class=\"mb-pin-row\"><span><b>"+pin.number+". "+esc(pin.name)+"</b><small>"+esc(pin.type)+" · "+esc(pin.voltage||"geen spanning")+" · "+esc(pin.signal||"geen signaal")+"</small></span><button type=\"button\" data-delete-pin=\""+pin.id+"\">×</button></div>").join(""):"<small>Geen pinnen gedefinieerd voor dit component.</small>";
    refreshNetSelectors();
  }
  function refreshNetSelectors(){
    for(const id of ["mb-net-from","mb-net-to"]){const select=el(id),old=select.value||el("mb-pin-component").value;select.innerHTML=items.map(item=>"<option value=\""+item.id+"\">"+esc(item.name)+"</option>").join("");if(items.some(item=>item.id===old))select.value=old;}
    for(const [id,componentSelect] of [["mb-net-from-pin","mb-net-from"],["mb-net-to-pin","mb-net-to"]]){
      const select=el(id),pins=pinDefinitions[el(componentSelect).value]||[];select.innerHTML=pins.map(pin=>"<option value=\""+pin.id+"\">"+pin.number+" · "+esc(pin.name)+"</option>").join("");
    }
    el("mb-net-list").innerHTML=schematicNets.length?schematicNets.map(net=>{const a=items.find(item=>item.id===net.fromComponent),b=items.find(item=>item.id===net.toComponent),pa=(pinDefinitions[net.fromComponent]||[]).find(pin=>pin.id===net.fromPin),pb=(pinDefinitions[net.toComponent]||[]).find(pin=>pin.id===net.toPin);return "<div class=\"mb-pin-row\"><span><b>"+esc(net.name)+" · "+esc(net.kind)+"</b><small>"+esc(a?.name||"Ontbreekt")+"."+esc(pa?.name||"Pin?")+" ↔ "+esc(b?.name||"Ontbreekt")+"."+esc(pb?.name||"Pin?")+"</small></span><button type=\"button\" data-delete-net=\""+net.id+"\">×</button></div>";}).join(""):"<small>Nog geen schema-netten.</small>";
  }
  el("jump-pin-manager").addEventListener("click",()=>el("mainboard-pin-manager").scrollIntoView({behavior:"smooth",block:"start"}));
  el("jump-schematic").addEventListener("click",()=>el("mainboard-schematic").scrollIntoView({behavior:"smooth",block:"start"}));
  el("mb-pin-component").addEventListener("change",refreshPinManager);
  el("mb-pin-add").addEventListener("click",()=>{
    const componentId=el("mb-pin-component").value;if(!componentId)return;
    try{addPinDefinition(pinDefinitions,componentId,{number:el("mb-pin-number").value,name:el("mb-pin-name").value,type:el("mb-pin-type").value,voltage:el("mb-pin-voltage").value,signal:el("mb-pin-signal").value});save();refreshPinManager();el("mb-pin-status").textContent="Pin toegevoegd en opgeslagen.";el("mb-pin-number").value=String((pinDefinitions[componentId]||[]).length+1);el("mb-pin-name").value="";el("mb-pin-voltage").value="";el("mb-pin-signal").value="";}catch(error){el("mb-pin-status").textContent=error.message;}
  });
  el("mb-pin-list").addEventListener("click",event=>{const button=event.target.closest("[data-delete-pin]");if(!button)return;const componentId=el("mb-pin-component").value;pinDefinitions[componentId]=(pinDefinitions[componentId]||[]).filter(pin=>pin.id!==button.dataset.deletePin);schematicNets=schematicNets.filter(net=>!(net.fromComponent===componentId&&net.fromPin===button.dataset.deletePin)&&!(net.toComponent===componentId&&net.toPin===button.dataset.deletePin));save();refreshPinManager();});
  el("mb-pin-check").addEventListener("click",()=>{const issues=validatePinDefinitions(items,pinDefinitions);el("mb-pin-status").textContent=issues.length?issues.length+" aandachtspunt(en): "+issues.slice(0,5).map(issue=>issue.message).join(" · "):"Pinbezetting gecontroleerd: geen ontbrekende pinvelden of dubbele pinnummers.";});
  el("mb-net-from").addEventListener("change",refreshNetSelectors);el("mb-net-to").addEventListener("change",refreshNetSelectors);
  el("mb-net-add").addEventListener("click",()=>{const from=el("mb-net-from").value,to=el("mb-net-to").value,fromPin=el("mb-net-from-pin").value,toPin=el("mb-net-to-pin").value;if(!fromPin||!toPin)return notify("Definieer eerst pinnen voor beide componenten.");if(from===to&&fromPin===toPin)return notify("Een pin kan niet met zichzelf worden verbonden.");const name=el("mb-net-name").value.trim()||"NET_"+(schematicNets.length+1);schematicNets.push(createSchematicNet({name,fromComponent:from,fromPin,toComponent:to,toPin,kind:el("mb-net-kind").value}));save();refreshNetSelectors();el("mb-schematic-status").textContent="Schema-net "+name+" toegevoegd.";});
  el("mb-net-list").addEventListener("click",event=>{const button=event.target.closest("[data-delete-net]");if(!button)return;schematicNets=schematicNets.filter(net=>net.id!==button.dataset.deleteNet);save();refreshNetSelectors();});
  el("mb-schematic-check").addEventListener("click",()=>{const issues=validateSchematic(items,pinDefinitions,schematicNets);el("mb-schematic-status").textContent=issues.length?issues.length+" fout(en): "+issues.map(issue=>issue.message).join(" · "):"Schema-controle geslaagd: "+schematicNets.length+" net(ten), alle component- en pinverwijzingen bestaan.";});
  el("mb-schematic-export").addEventListener("click",()=>{const doc=buildSchematicDocument(items,pinDefinitions,schematicNets);exportSchematic(doc);notify("NEX-MB01 schema geëxporteerd.");});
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

  const batteryFields = [["bat-series","seriesCells"],["bat-parallel","parallelCells"],["bat-capacity","cellCapacityMah"],["bat-cell-voltage","cellNominalVoltage"],["bat-usb-watts","usbInputWatts"],["bat-charge-share","chargePowerSharePercent"],["bat-efficiency","conversionEfficiencyPercent"],["bat-max-c","maxCellChargeRateC"]];
  function syncBatteryFields() {
    for (const [id,key] of batteryFields) el(id).value = batteryDesign[key] ?? "";
    el("bat-removable").checked = batteryDesign.removable;
    el("bat-poweroff").checked = batteryDesign.requirePowerOffForRemoval;
    renderBatteryResults();
  }
  function readBatteryFields() {
    const next = {};
    for (const [id,key] of batteryFields) next[key] = el(id).value === "" ? null : Number(el(id).value);
    next.removable = el("bat-removable").checked;
    next.requirePowerOffForRemoval = el("bat-poweroff").checked;
    batteryDesign = createBatteryDesign({ ...batteryDesign, ...next });
  }
  function renderBatteryResults() {
    const result = calculateBatteryDesign(batteryDesign);
    const fmt = value => Number.isFinite(value) ? value.toFixed(2) : "—";
    el("battery-results").innerHTML = [
      ["Packspanning nominaal",fmt(result.packVoltage)+" V"],
      ["Packcapaciteit",Math.round(result.packCapacityMah)+" mAh"],
      ["Energie-inhoud",fmt(result.energyWh)+" Wh"],
      ["Beschikbaar laadvermogen (model)",fmt(result.allocatedChargePowerW)+" W"],
      ["Berekende pack-laadstroom",fmt(result.packChargeCurrentA)+" A"],
      ["Berekende cel-C-rate",fmt(result.cellRateC)+" C"]
    ].map(([label,value])=>"<div><small>"+esc(label)+"</small><b>"+esc(value)+"</b></div>").join("");
  }
  el("battery-save").addEventListener("click",()=>{readBatteryFields();save();renderBatteryResults();el("battery-validation").textContent="Batterijontwerp opgeslagen in dit NEX Studio-project.";});
  el("battery-validate").addEventListener("click",()=>{readBatteryFields();const issues=validateBatteryDesign(batteryDesign);save();el("battery-validation").innerHTML=issues.length?"<ul>"+issues.map(issue=>"<li class=\"mb-"+issue.level+"\">"+esc(issue.message)+"</li>").join("")+"</ul>":"Basiscontrole geslaagd. Datasheet- en hardwarevalidatie blijven vereist.";el("battery-validation").className=issues.some(issue=>issue.level==="error")?"mb-invalid":"mb-valid";renderBatteryResults();});
  for (const [id] of batteryFields) el(id).addEventListener("input",()=>{readBatteryFields();renderBatteryResults();});
  el("bat-removable").addEventListener("change",readBatteryFields);
  el("bat-poweroff").addEventListener("change",readBatteryFields);
  const protectionFields = [["bp-protector","protectorPartNumber"],["bp-monitor","cellMonitor"],["bp-ov","overVoltagePerCell"],["bp-uv","underVoltagePerCell"],["bp-oc","overCurrentLimitA"],["bp-sensors","temperatureSensorCount"],["bp-charge-min","chargeTempMinC"],["bp-charge-max","chargeTempMaxC"],["bp-discharge-min","dischargeTempMinC"],["bp-discharge-max","dischargeTempMaxC"],["bp-connector","connectorPartNumber"],["bp-connector-current","connectorContinuousCurrentA"],["bp-contact-count","connectorContactCount"],["bp-gauge","fuelGaugePartNumber"]];
  const protectionChecks = [["bp-short","shortCircuitProtection"],["bp-keyed","keyedConnector"],["bp-recessed","recessedContacts"],["bp-reverse","reverseInsertionProtection"],["bp-removable","replaceableWithoutBoardRemoval"],["bp-hotswap","hotSwap"]];
  function syncBatteryProtection(){
    for(const [id,key] of protectionFields)el(id).value=batteryProtection[key]??"";
    for(const [id,key] of protectionChecks)el(id).checked=batteryProtection[key];
    el("bp-pack-id").value=batteryProtection.packIdentification;
  }
  function readBatteryProtection(){
    const next={};
    for(const [id,key] of protectionFields)next[key]=el(id).value===""?null:(["protectorPartNumber","cellMonitor","connectorPartNumber","fuelGaugePartNumber"].includes(key)?el(id).value:Number(el(id).value));
    for(const [id,key] of protectionChecks)next[key]=el(id).checked;
    next.packIdentification=el("bp-pack-id").value;
    batteryProtection=createBatteryProtection({...batteryProtection,...next});
  }
  el("bp-save").addEventListener("click",()=>{readBatteryProtection();save();el("bp-validation").textContent="Battery protection- en connectorontwerp opgeslagen in dit project.";});
  el("bp-validate").addEventListener("click",()=>{readBatteryFields();readBatteryProtection();const battery=calculateBatteryDesign(batteryDesign);const issues=validateBatteryProtection(batteryProtection,battery);save();el("bp-validation").innerHTML=issues.length?"<ul>"+issues.map(issue=>"<li class=\\"mb-"+issue.level+"\\">"+esc(issue.message)+"</li>").join("")+"</ul>":"Geen ontbrekende basisvelden gevonden. Datasheetreview en fysieke veiligheidstests blijven verplicht.";el("bp-validation").className=issues.some(issue=>issue.level==="error")?"mb-invalid":"mb-valid";});
  for(const [id] of protectionFields)el(id).addEventListener("input",readBatteryProtection);
  for(const [id] of protectionChecks)el(id).addEventListener("change",readBatteryProtection);
  el("bp-pack-id").addEventListener("change",readBatteryProtection);
  function renderPowerBudget(){
    el("pb-usable").value=phonePowerBudget.usableEnergyPercent;
    el("pb-loads").innerHTML=phonePowerBudget.loads.map(load=>"<div class=\\"pb-load-row\\"><b>"+esc(load.name)+"</b><label>Gemiddeld (W)<input type=\\"number\\" min=\\"0\\" step=\\"0.01\\" data-pb-id=\\""+load.id+"\\" data-pb-field=\\"averagePowerW\\" value=\\""+load.averagePowerW+"\\"></label><label>Piek (W)<input type=\\"number\\" min=\\"0\\" step=\\"0.01\\" data-pb-id=\\""+load.id+"\\" data-pb-field=\\"peakPowerW\\" value=\\""+load.peakPowerW+"\\"></label></div>").join("");
    renderPowerBudgetResults();
  }
  function renderPowerBudgetResults(){
    const result=calculatePowerBudget(phonePowerBudget,calculateBatteryDesign(batteryDesign));
    const fmt=value=>Number.isFinite(value)?value.toFixed(2):"—";
    el("pb-results").innerHTML=[["Gemiddeld totaal",fmt(result.averagePowerW)+" W"],["Gelijktijdige piek-som",fmt(result.peakPowerW)+" W"],["Bruikbare energie (model)",fmt(result.usableEnergyWh)+" Wh"],["Geschatte runtime",result.estimatedRuntimeHours==null?"Nog niet berekenbaar":fmt(result.estimatedRuntimeHours)+" uur"]].map(([label,value])=>"<div><small>"+esc(label)+"</small><b>"+esc(value)+"</b></div>").join("");
  }
  function readPowerBudget(){
    phonePowerBudget.usableEnergyPercent=Number(el("pb-usable").value);
    phonePowerBudget.loads=phonePowerBudget.loads.map(load=>{const next={...load};for(const field of ["averagePowerW","peakPowerW"]){const input=el("pb-loads").querySelector("[data-pb-id=\\""+load.id+"\\"][data-pb-field=\\""+field+"\\"]");next[field]=input&&input.value!==""?Number(input.value):0;}return next;});
    phonePowerBudget=createPowerBudget(phonePowerBudget);
  }
  el("pb-loads").addEventListener("input",()=>{readPowerBudget();renderPowerBudgetResults();});
  el("pb-usable").addEventListener("input",()=>{readPowerBudget();renderPowerBudgetResults();});
  el("pb-save").addEventListener("click",()=>{readPowerBudget();save();el("pb-validation").textContent="Power budget opgeslagen in dit NEX Studio-project.";});
  el("pb-validate").addEventListener("click",()=>{readPowerBudget();const issues=validatePowerBudget(phonePowerBudget);save();el("pb-validation").innerHTML=issues.length?"<ul>"+issues.map(issue=>"<li class=\\"mb-"+issue.level+"\\">"+esc(issue.message)+"</li>").join("")+"</ul>":"Invoercontrole geslaagd. Meetdata en worst-case systeemvalidatie blijven nodig.";el("pb-validation").className=issues.some(issue=>issue.level==="error")?"mb-invalid":"mb-valid";renderPowerBudget();});
  function renderNexSocArchitecture() {
    const reg = nexSocArchitecture.registerFile;
    el("nex-soc-summary").innerHTML = [
      ["Architectuur", nexSocArchitecture.architecture],
      ["Databreedte", nexSocArchitecture.wordSize + "-bit"],
      ["Adresbreedte", nexSocArchitecture.addressSize + "-bit"],
      ["Instructiewoord", nexSocArchitecture.instructionSize + "-bit (voorlopig)"],
      ["Uitvoering", nexSocArchitecture.executionModel],
      ["Geheugenmodel", nexSocArchitecture.memoryModel],
      ["Bytevolgorde", nexSocArchitecture.byteOrder]
    ].map(([label,value]) => "<div><small>"+esc(label)+"</small><b>"+esc(value)+"</b></div>").join("");
    el("nex-soc-registers").innerHTML = [
      ["Algemene registers", reg.generalPurpose + " × " + reg.registerWidth + "-bit"],
      ["Nulregister", reg.zeroRegister],
      ["Stack pointer", reg.stackPointer],
      ["Program counter", reg.programCounter],
      ["Statusregister", reg.statusRegister],
      ["Privilegeniveaus", nexSocArchitecture.privilegeLevels.join(" · ")]
    ].map(([label,value]) => "<div><small>"+esc(label)+"</small><b>"+esc(value)+"</b></div>").join("");
    const micro = nexSocArchitecture.microarchitecture;
    const blocks = [
      ["Registerbestand", reg.generalPurpose+" × "+reg.registerWidth+"-bit · "+micro.registerFilePorts.read+" leespoorten · "+micro.registerFilePorts.write+" schrijfpoort"],
      ["ALU", micro.alu.width+"-bit · "+micro.alu.operations.join(", ")],
      ["Rekenunits", micro.alu.separateUnits.join(" en ")+" als afzonderlijke units (voorstel)"],
      ["Instructiedecoder", micro.instructionDecoder.tasks.join(" · ")],
      ["Control unit", micro.controlUnit.model+" · "+micro.controlUnit.responsibilities.join(" · ")],
      ["Load/store-unit", micro.loadStoreUnit.addressGeneration+" · "+micro.loadStoreUnit.dataWidth+"-bit · alignmentcontrole"],
      ["Interrupt- en exception-unit", micro.exceptionUnit.handles.join(" · ")]
    ];
    el("nex-soc-microarchitecture").innerHTML = blocks.map(([name,detail]) => "<div><b>"+esc(name)+"</b><small>"+esc(detail)+"</small></div>").join("");
    el("nex-soc-pipeline").innerHTML = micro.pipeline.map((stage,index) => "<div><b>"+(index+1)+". "+esc(stage)+"</b><small>"+(index===0?"Instructie ophalen":index===1?"Instructie decoderen en registers lezen":index===2?"ALU-bewerking of adresberekening":index===3?"Geheugen lezen of schrijven":"Resultaat terugschrijven")+"</small></div>").join("");
    const encoding = nexSocArchitecture.instructionEncoding;
    el("nex-soc-formats").innerHTML = encoding.formats.map(format =>
      "<div><b>"+esc(format.id)+" · "+esc(format.name)+"</b><small>"+esc(format.fields)+"</small><small>"+esc(format.use)+"</small></div>"
    ).join("");
    el("nex-soc-opcodes").innerHTML = encoding.opcodes.map(op =>
      "<tr><td><code>"+esc(op.code)+"</code></td><td><b>"+esc(op.mnemonic)+"</b></td><td>"+esc(op.format)+"</td><td>"+esc(op.description)+"</td></tr>"
    ).join("");
    el("nex-soc-instructions").innerHTML = nexSocArchitecture.instructionGroups.map(group =>
      "<div><b>"+esc(group.name)+"</b><small>"+esc(group.examples)+"</small></div>"
    ).join("");
    el("nex-soc-notes").textContent = nexSocArchitecture.notes.join(" ");
  }
  el("nex-soc-save").addEventListener("click", () => { save(); el("nex-soc-status").textContent = "NEX-64 architectuur opgeslagen in dit project."; });
  el("nex-soc-validate").addEventListener("click", () => {
    const issues = validateNexSocArchitecture(nexSocArchitecture);
    el("nex-soc-status").textContent = issues.length ? issues.join(" ") : "Basiscontrole geslaagd. De formele opcode-, register- en timing-specificaties moeten nog worden uitgewerkt.";
    el("nex-soc-status").className = issues.length ? "mb-invalid" : "mb-valid";
  });
  syncBatteryFields();
  syncBatteryProtection();
  renderPowerBudget();
  renderNexSocArchitecture();
  syncMainboardFields(); refreshBusTools(); refreshPinManager(); drawCatalog(); draw(); save();
}
