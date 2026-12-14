# GitHub REST API Integration

`gh-repo-pulse` consumes the following public GitHub REST API v3 endpoints:

| Endpoint | Purpose |
| :--- | :--- |
| `GET /repos/{owner}/{repo}` | Core repository metadata (stars, forks, license, description) |
| `GET /repos/{owner}/{repo}/languages` | Byte-count breakdown of languages |
| `GET /repos/{owner}/{repo}/commits?per_page=5` | Five most recent commits |

## Rate Limits
- Unauthenticated browser requests: **60 requests / hour** per IP.
- Authenticated CLI requests (`GITHUB_TOKEN` env var): **5,000 requests / hour**.