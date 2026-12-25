export function createBackup(project) {
  return new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
}
