# gh-repo-pulse

A lightweight web dashboard & CLI tool powered by the **GitHub REST API** to inspect any public repository's health, languages, and recent commits.

## Live Web Dashboard
Hosted via GitHub Pages: **https://ahmed-itsme.github.io/gh-repo-pulse/**

You can also deep-link to any repository:
```
https://ahmed-itsme.github.io/gh-repo-pulse/?repo=cli/cli
```

## CLI Usage (Node 18+)
```bash
node cli/pulse.mjs AHMED-itsme/gh-repo-pulse
```
Optional: set `GITHUB_TOKEN` in your environment for higher API rate limits (5,000 req/hr).

## Documentation
- [GitHub REST API Endpoints & Rate Limits](docs/API.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Security Policy](SECURITY.md)

## License
MIT © AHMED-itsme