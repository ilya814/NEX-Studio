import { showEditor, currentProject, changed } from "./editor-utils.js";

const options = {
  ram: ["4 GB", "6 GB", "8 GB", "12 GB", "16 GB", "24 GB"],
  storage: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB", "2 TB"],
  material: ["Aluminium", "Titanium", "Roestvrij staal", "Kunststof", "Keramiek"],
  ip: ["Geen rating", "IP54", "IP67", "IP68", "IP69"]
};

function safe(value, fallback) {
  return String(value ?? fallback).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function render(container) {
  const saved = currentProject()?.data?.specs || {};
  const select = (id, label, values, fallback) => `<label>${label}<select id="${id}">${values.map(value => `<option value="${value}" ${(saved[id] || fallback) === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>`;

  showEditor(container, "Smartphone-specificaties", "Leg de technische configuratie van jouw NEX-telefoon vast.", `
    <div class="spec-grid panel">
      <label>Modelnaam<input id="model" maxlength="80" value="${safe(saved.model, "NEX One")}"></label>
      <label>Besturingssysteem<input id="os" maxlength="80" value="${safe(saved.os, "NEX OS")}"></label>
      <label>Processor<input id="cpu" maxlength="100" value="${safe(saved.cpu, "NEX Core X1")}"></label>
      ${select("ram", "RAM", options.ram, "8 GB")}
      ${select("storage", "Opslag", options.storage, "256 GB")}
      <label>Batterijcapaciteit (mAh)<input id="battery" type="number" min="500" max="20000" value="${safe(saved.battery, 5000)}"></label>
      <label>Hoofdcamera (MP)<input id="camera" type="number" min="1" max="500" value="${safe(saved.camera, 50)}"></label>
      ${select("material", "Materiaal frame", options.material, "Aluminium")}
      ${select("ip", "Waterbestendigheid", options.ip, "Geen rating")}
      <button class="primary-button" id="save-specs">Specificaties opslaan</button>
    </div>
    <p class="muted">Deze waarden beschrijven je ontwerp. Ze simuleren geen echte hardwareprestaties of certificeringen.</p>
  `);

  container.querySelector("#save-specs").addEventListener("click", () => {
    const data = {};
    ["model", "os", "cpu", "ram", "storage", "battery", "camera", "material", "ip"].forEach(key => {
      const field = container.querySelector("#" + key);
      data[key] = field.type === "number" ? Number(field.value) : field.value.trim();
    });
    changed({ specs: data });
    container.querySelector("#save-specs").textContent = "Opgeslagen";
  });
}
