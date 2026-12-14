import { inspectRepo } from "./api.js";
import { renderReport } from "./render.js";

const form = document.getElementById("repo-form");
const input = document.getElementById("repo-input");
const statusEl = document.getElementById("status");
const rateEl = document.getElementById("rate-limit");
const resultsEl = document.getElementById("results");

export async function loadRepo(fullName) {
  const cleaned = fullName.trim().replace(/^https?:\/\/github\.com\//i, "").replace(/\/+$/, "");
  if (!cleaned.includes("/")) {
    statusEl.textContent = "Please enter a repository in owner/repo format.";
    return;
  }
  input.value = cleaned;
  statusEl.textContent = `Fetching ${cleaned} from GitHub API...`;
  resultsEl.classList.add("hidden");

  try {
    const report = await inspectRepo(cleaned);
    statusEl.textContent = "";
    if (report.rateLimit?.remaining != null) {
      rateEl.textContent = `GitHub API Rate Limit: ${report.rateLimit.remaining} / ${report.rateLimit.limit} remaining`;
    }
    renderReport(resultsEl, report);
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  loadRepo(input.value);
});

const initialRepo = new URLSearchParams(window.location.search).get("repo");
if (initialRepo) {
  loadRepo(initialRepo);
}