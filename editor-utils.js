export function showEditor(container, title, description, body) {
  container.innerHTML = `<section class="page"><div class="page-head"><h1>${title}</h1><p>${description}</p></div>${body}</section>`;
  return container;
}
export function notify(message) {
  const area = document.querySelector("#toast-area");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  area.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}
export function changed(data) {
  window.dispatchEvent(new CustomEvent("nex:projectchange", { detail: { data } }));
}
export function currentProject() { return window.nexStudio?.getProject?.(); }
