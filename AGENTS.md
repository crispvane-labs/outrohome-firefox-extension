# AGENTS.md — OutroHome for YouTube™ (Firefox MV3)

Lightweight Firefox Manifest V3 extension that returns finished YouTube™ watch pages to a freshly loaded homepage with safe guards for ads, playlists, autoplay, typing, and scrolling.

## Core Engineering & Governance Rules (Mandatory)

- **Zero-PII Hygiene:** Never commit Personal Identifying Information (PII) in source code, comments, docs, test fixtures, screenshots/image metadata, build artifacts, or commit messages. This includes personal legal names, personal emails, street addresses, phone numbers, local OS usernames or home-directory paths, personal analytics/account IDs, or secrets/tokens.
- **Commit Identity:** Use a neutral contributor name and a GitHub `noreply` email (e.g. `Crispvane Labs Contributors <contributors@users.noreply.github.com>`).
- **Minimal Permissions & Dependencies:** Keep runtime dependencies minimal or zero where possible; request only the narrowest permissions required for the single stated purpose.
- **Security & CI Hygiene:** Pin third-party GitHub Actions to full commit SHAs, keep secrets out of version control, and never add telemetry or tracking.
- **Documentation Integrity:** Preserve existing comments, docstrings, and licence headers unrelated to your change.
- **Before Opening a PR:** Run the repository's verification commands below and confirm a clean `git status` with no untracked build/test artifacts.

## Commands

```bash
npm test      # Runs Node 22 native test suite (tests/*.test.js)
npm run package  # Builds AMO release archive via scripts/package.py
```

## Repository-Specific Guidelines

- Keep runtime code zero-dependency vanilla JavaScript in `src/` (`defaults.js`, `guard-logic.js`, `content.js`, `popup.js`).
- Maintain Promise-based `browser.storage.local` support (with `chrome.storage.local` callback fallback) and Firefox Gecko MV3 manifest requirements (`strict_min_version`, `data_collection_permissions: ["none"]`).
- Preserve fail-safe guard priority order in `src/guard-logic.js` and add unit tests in `tests/` for any guard or storage change.
- Do not commit generated archives in `dist/` unless explicitly requested.
