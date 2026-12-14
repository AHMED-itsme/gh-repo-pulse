#!/usr/bin/env node
const repo = process.argv[2];
if (!repo || !repo.includes("/")) {
  console.error("Usage: node cli/pulse.mjs <owner/repo>");
  process.exit(1);
}

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "gh-repo-pulse-cli"
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

const res = await fetch(`https://api.github.com/repos/${repo}`, { headers });
if (!res.ok) {
  console.error(`Error ${res.status}: ${res.statusText}`);
  process.exit(1);
}

const data = await res.json();
console.log(`${data.full_name} — ${data.description || "No description"}`);
console.log(`Stars: ${data.stargazers_count} | Forks: ${data.forks_count} | Open Issues: ${data.open_issues_count}`);
console.log(`Default Branch: ${data.default_branch} | License: ${data.license?.spdx_id || "None"}`);
console.log(`URL: ${data.html_url}`);