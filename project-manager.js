import { loadProject, saveProject } from "../storage/project-storage.js";
export async function getAllProjects() { const project = await loadProject(); return project ? [project] : []; }
export async function createProject(name) { const project = { id: crypto.randomUUID(), name, updatedAt: Date.now(), data: {} }; await saveProject(project); return project; }
export async function openProject(id) { const project = await loadProject(); return project?.id === id ? project : null; }
