export const PRESET_REPOS = [
  "AHMED-itsme/gh-repo-pulse",
  "cli/cli",
  "microsoft/vscode",
  "torvalds/linux"
];

export function mountPresets(container, onSelect) {
  container.innerHTML = "";
  for (const repo of PRESET_REPOS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-btn";
    btn.textContent = repo;
    btn.addEventListener("click", () => onSelect(repo));
    container.appendChild(btn);
  }
}