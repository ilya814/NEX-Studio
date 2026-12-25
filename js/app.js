import { renderPage } from "./core/router.js";
import { loadProject, saveProject, exportProject, importProject } from "./storage/project-storage.js";
import { showToast } from "./ui/notifications.js";

const defaultProject = () => ({
  id: crypto.randomUUID(),
  name: "Mijn NEX One",
  updatedAt: Date.now(),
  data: { osConfig: { deviceName: 'NEX One', osName: 'NEX OS', version: '1.0.0', wallpaper: '#211b3a', accent: '#a78bfa', theme: 'Donker', layout: '4 kolommen', bootText: 'Welkom bij NEX OS', apps: ['Instellingen', 'Bestanden', 'Camera', 'Galerij', 'Browser', 'Berichten'] }, specs: {}, electronics: [], pcb: { pads: [], traces: [], layers: ["Top copper", "Bottom copper"] }, case: {}, display: {}, assembly: [], accessories: [] }
});

let project = await loadProject() || defaultProject();
let saveTimer;

function refreshProjectName() {
  document.querySelector("#project-name").textContent = project.name;
}

function scheduleSave() {
  document.querySelector("#save-status").textContent = "Opslaan…";
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    project.updatedAt = Date.now();
    await saveProject(project);
    document.querySelector("#save-status").textContent = "Opgeslagen";
  }, 350);
}

window.addEventListener("nex:projectchange", event => {
  if (event.detail?.data) project.data = { ...project.data, ...event.detail.data };
  scheduleSave();
});

window.nexStudio = {
  getProject: () => project,
  updateProject: patch => {
    project = { ...project, ...patch };
    scheduleSave();
  }
};

async function openPage(page) {
  const button = document.querySelector(`[data-page="${page}"]`);
  if (!button) {
    showToast("Deze pagina bestaat niet: " + page);
    return;
  }
  document.querySelectorAll("[data-page]").forEach(item => item.classList.toggle("active", item === button));
  try {
    await renderPage(page);
  } catch (error) {
    console.error("NEX Studio page error:", page, error);
    showToast("Openen mislukt: " + (error?.message || "onbekende fout"));
  }
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-page], [data-open], #start-os");
  if (!button) return;
  const page = button.dataset.page || button.dataset.open || (button.id === "start-os" ? "os" : "");
  if (!page) return;
  event.preventDefault();
  void openPage(page);
});

window.addEventListener("nex:navigate", event => {
  const page = event.detail?.page;
  if (typeof page === "string") void openPage(page);
});

document.querySelector("#new-project").addEventListener("click", async () => {
  const name = prompt("Naam voor je nieuwe project:", "Mijn smartphone");
  if (!name?.trim()) return;
  project = defaultProject();
  project.name = name.trim();
  await saveProject(project);
  refreshProjectName();
  await renderPage("home");
  showToast("Nieuw project aangemaakt.");
});

document.querySelector("#export-project").addEventListener("click", () => {
  exportProject(project);
  showToast("Project geëxporteerd.");
});

document.querySelector("#import-project").addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    project = await importProject(file);
    await saveProject(project);
    refreshProjectName();
    await renderPage("home");
    showToast("Project geïmporteerd.");
  } catch (error) {
    showToast(`Importeren mislukt: ${error.message}`);
  }
  event.target.value = "";
});

refreshProjectName();
await renderPage("home");

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}
