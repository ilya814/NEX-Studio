import { showEditor, currentProject, changed } from "./editor-utils.js";

const defaults = {
  deviceName: "NEX One",
  osName: "NEX OS",
  version: "1.0.0",
  wallpaper: "#211b3a",
  accent: "#a78bfa",
  layout: "4 kolommen",
  theme: "Donker",
  bootText: "Welkom bij NEX OS",
  apps: ["Instellingen", "Bestanden", "Camera", "Galerij", "Browser", "Berichten"]
};

const escapeHTML = value => String(value ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function render(container) {
  const saved = { ...defaults, ...(currentProject()?.data?.osConfig || {}) };
  showEditor(container, "OS Studio", "Bouw en personaliseer je eigen besturingssysteem voor je NEX-apparaat.", `
    <div class="os-studio">
      <section class="os-preview-panel panel">
        <div class="os-preview-top"><span>LIVE VOORBEELD</span><span id="os-preview-version">NEX OS ${escapeHTML(saved.version)}</span></div>
        <div class="os-device" id="os-device" style="--os-wallpaper:${escapeHTML(saved.wallpaper)};--os-accent:${escapeHTML(saved.accent)}">
          <div class="os-status"><span>09:41</span><span>● ● ▰</span></div>
          <div class="os-clock"><strong>09:41</strong><span>Maandag 25 december</span></div>
          <div class="os-boot-label" id="os-preview-boot">${escapeHTML(saved.bootText)}</div>
          <div class="os-home-title" id="os-preview-name">${escapeHTML(saved.deviceName)}</div>
          <div class="os-app-grid" id="os-app-grid">${saved.apps.map((app,i)=>`<div class="os-app"><span>${["⚙","▣","▧","▤","◎","✉","♫","◉"][i%8]}</span><small>${escapeHTML(app)}</small></div>`).join("")}</div>
          <div class="os-dock"><span>☎</span><span>◎</span><span>▣</span><span>⚙</span></div>
        </div>
        <p class="muted">Dit is een interactieve ontwerp-preview. Het maakt nog geen installeerbaar OS-image of echte telefoonfirmware.</p>
      </section>
      <section class="panel os-settings">
        <h2>Mijn besturingssysteem</h2>
        <label>Naam van je apparaat<input id="os-device-name" maxlength="32" value="${escapeHTML(saved.deviceName)}"></label>
        <label>Naam van je OS<input id="os-name" maxlength="32" value="${escapeHTML(saved.osName)}"></label>
        <label>Versie<input id="os-version" maxlength="16" value="${escapeHTML(saved.version)}"></label>
        <label>Startschermkleur<input id="os-wallpaper" type="color" value="${escapeHTML(saved.wallpaper)}"></label>
        <label>Accentkleur<input id="os-accent" type="color" value="${escapeHTML(saved.accent)}"></label>
        <label>Thema<select id="os-theme"><option ${saved.theme==="Donker"?"selected":""}>Donker</option><option ${saved.theme==="Licht"?"selected":""}>Licht</option></select></label>
        <label>App-indeling<select id="os-layout"><option ${saved.layout==="4 kolommen"?"selected":""}>4 kolommen</option><option ${saved.layout==="3 kolommen"?"selected":""}>3 kolommen</option></select></label>
        <label>Welkomsttekst<input id="os-boot" maxlength="60" value="${escapeHTML(saved.bootText)}"></label>
        <label>Apps op je startscherm (één per regel)<textarea id="os-apps" rows="6">${escapeHTML(saved.apps.join("\n"))}</textarea></label>
        <button class="primary-button" id="save-os">OS-ontwerp opslaan</button>
        <p class="muted" id="os-save-status">Wijzigingen worden opgeslagen in je huidige project.</p>
      </section>
    </div>
  `);

  const read = () => ({
    deviceName: container.querySelector("#os-device-name").value.trim() || defaults.deviceName,
    osName: container.querySelector("#os-name").value.trim() || defaults.osName,
    version: container.querySelector("#os-version").value.trim() || defaults.version,
    wallpaper: container.querySelector("#os-wallpaper").value,
    accent: container.querySelector("#os-accent").value,
    theme: container.querySelector("#os-theme").value,
    layout: container.querySelector("#os-layout").value,
    bootText: container.querySelector("#os-boot").value.trim(),
    apps: container.querySelector("#os-apps").value.split("\n").map(v=>v.trim()).filter(Boolean).slice(0,12)
  });
  const preview = () => {
    const data = read();
    const device = container.querySelector("#os-device");
    device.style.setProperty("--os-wallpaper", data.wallpaper);
    device.style.setProperty("--os-accent", data.accent);
    device.classList.toggle("os-light", data.theme === "Licht");
    container.querySelector("#os-preview-boot").textContent = data.bootText;
    container.querySelector("#os-preview-name").textContent = data.deviceName;
    container.querySelector("#os-preview-version").textContent = data.osName + " " + data.version;
    container.querySelector("#os-app-grid").innerHTML = data.apps.map((app,i)=>`<div class="os-app"><span>${["⚙","▣","▧","▤","◎","✉","♫","◉"][i%8]}</span><small>${escapeHTML(app)}</small></div>`).join("");
    container.querySelector("#os-app-grid").style.gridTemplateColumns = data.layout === "3 kolommen" ? "repeat(3,1fr)" : "repeat(4,1fr)";
  };
  container.querySelectorAll(".os-settings input,.os-settings select,.os-settings textarea").forEach(field=>field.addEventListener("input",preview));
  container.querySelector("#save-os").addEventListener("click",()=>{
    const data=read();
    changed({osConfig:data});
    container.querySelector("#os-save-status").textContent="Opgeslagen in je NEX Studio-project.";
  });
  preview();
}
