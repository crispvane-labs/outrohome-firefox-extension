# OutroHome for YouTube™ (Firefox Edition)

**Maintainer:** OutroHome Contributors  
**License:** MIT  
**Target Platform:** Firefox Desktop 140.0+ (Manifest V3)

OutroHome for YouTube™ is a lightweight, zero-data Firefox Manifest V3 extension that returns you to a freshly loaded YouTube™ homepage after a watch-page video ends naturally, with built-in safeguards for ads, playlists, Autoplay, comment drafting, Picture-in-Picture, modals, and Back-button history.

## Firefox-Specific Architecture

- **`browser_specific_settings.gecko`**:
  - `id`: `{b7f3e412-9a6d-4c8e-a512-7d3f89e4c102}`
  - `strict_min_version`: `140.0` (required for Firefox built-in `data_collection_permissions`)
  - `data_collection_permissions`: `{"required": ["none"]}`
- **`incognito`: `"spanning"`**: Matches Firefox's native private-browsing architecture.
- **Cross-Browser Storage Layer**: `src/popup.js` and `src/content.js` use Firefox's Promise-based `browser.storage.local` API first, with automatic fallback to `chrome.storage.local`.
- **Unminified Vanilla JS**: Plain ES modules/IIFEs with zero build step and zero third-party dependencies, so no separate source-code archive is required by AMO reviewers.

## Local Testing in Firefox (`about:debugging`)

1. Open Firefox (`140.0` or newer) and navigate to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...**.
3. Select `manifest.json` inside this folder.
4. Open `https://www.youtube.com/watch?v=...` and verify the countdown toast, `Esc` / Cancel button, toolbar popup toggles, and safety guards.

## Packaging & Verification

```bash
node --test tests/guard-logic.test.js
python3 scripts/package.py
```

Outputs a deterministic, AMO-compliant archive at `dist/outrohome-firefox-0.1.1.zip` alongside `dist/SHA256SUMS.txt`.

## Non-Affiliation Notice

OutroHome for YouTube™ is an independent third-party utility maintained by OutroHome Contributors. It is not affiliated with, endorsed by, or sponsored by Alphabet Inc., Google LLC, YouTube, Mozilla Corporation, or Mozilla Foundation.
