import { initializeDatabase, STORE_NAME } from "./database.js";
const FALLBACK_KEY = "nex-studio-project";
export async function loadProject() {
  try {
    const db = await initializeDatabase();
    if (!db) return JSON.parse(localStorage.getItem(FALLBACK_KEY) || "null");
    return await new Promise((resolve, reject) => {
      const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get("active");
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } catch {
    return JSON.parse(localStorage.getItem(FALLBACK_KEY) || "null");
  }
}
export async function saveProject(project) {
  const record = { ...project, id: "active", projectId: project.id };
  try {
    const db = await initializeDatabase();
    if (!db) throw new Error("IndexedDB unavailable");
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } catch {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(project));
  }
}
export function exportProject(project) {
  const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `${(project.name || "nex-project").replace(/[^a-z0-9-_]/gi, "_")}.json`;
  a.click(); URL.revokeObjectURL(url);
}
export async function importProject(file) {
  const data = JSON.parse(await file.text());
  if (!data || typeof data !== "object" || !data.name) throw new Error("Dit is geen geldig NEX-projectbestand.");
  data.id = crypto.randomUUID();
  data.updatedAt = Date.now();
  return data;
}
