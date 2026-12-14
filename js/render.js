function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function renderReport(container, { repo, languages, commits }) {
  const totalBytes = Object.values(languages).reduce((a, b) => a + b, 0) || 1;
  const langItems = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang, bytes]) => `<span>${escapeHtml(lang)} (${((bytes / totalBytes) * 100).toFixed(1)}%)</span>`)
    .join(" · ");

  const commitItems = commits
    .map((c) => {
      const msg = escapeHtml((c.commit?.message || "").split("\n")[0]);
      const sha = escapeHtml((c.sha || "").slice(0, 7));
      return `<li><code>${sha}</code> ${msg}</li>`;
    })
    .join("");

  container.innerHTML = `
    <div class="card">
      <h2><a href="${repo.html_url}" target="_blank" rel="noopener">${escapeHtml(repo.full_name)}</a></h2>
      <p>${escapeHtml(repo.description || "No description provided.")}</p>
      <div class="stats">
        <div class="stat"><strong>${repo.stargazers_count.toLocaleString()}</strong>Stars</div>
        <div class="stat"><strong>${repo.forks_count.toLocaleString()}</strong>Forks</div>
        <div class="stat"><strong>${repo.open_issues_count.toLocaleString()}</strong>Open Issues</div>
        <div class="stat"><strong>${escapeHtml(repo.license?.spdx_id || "None")}</strong>License</div>
      </div>
    </div>
    <div class="card">
      <h3>Languages</h3>
      <p>${langItems || "No language data available."}</p>
    </div>
    <div class="card">
      <h3>Recent Commits</h3>
      <ul>${commitItems || "<li>No commits found.</li>"}</ul>
    </div>
  `;
  container.classList.remove("hidden");
}