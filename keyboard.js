export function initializeKeyboard({ onDelete } = {}) {
  window.addEventListener("keydown", event => {
    if (event.key === "Delete" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) onDelete?.();
  });
}
