const API_BASE = "https://api.github.com";

export async function ghFetch(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { Accept: "application/vnd.github+json" }
  });
  const remaining = res.headers.get("X-RateLimit-Remaining");
  const limit = res.headers.get("X-RateLimit-Limit");
  if (!res.ok) {
    throw new Error(`GitHub API error ${res.status}: ${res.statusText}`);
  }
  const data = await res.json();
  return { data, rateLimit: { remaining, limit } };
}

export async function inspectRepo(fullName) {
  const [repoRes, langRes, commitsRes] = await Promise.all([
    ghFetch(`/repos/${fullName}`),
    ghFetch(`/repos/${fullName}/languages`),
    ghFetch(`/repos/${fullName}/commits?per_page=5`)
  ]);
  return {
    repo: repoRes.data,
    languages: langRes.data,
    commits: commitsRes.data,
    rateLimit: repoRes.rateLimit
  };
}