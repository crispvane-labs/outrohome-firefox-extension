# OutroHome for YouTube™ (Firefox MV3) — Verification Report & Live QA Checklist

**Maintainer:** OutroHome Contributors  
**License:** MIT  
**Target Version:** `0.1.1` (`Firefox Desktop 140.0+`)

## 1. Automated Verification Results
- **Syntax Validation:** `node --check src/defaults.js src/guard-logic.js src/content.js src/popup.js`
- **Core Guard Logic Tests (`tests/guard-logic.test.js`):** `11/11` passed (`normalizeSettings`, `isWatchPage`, `hasPlaylistParam`, `isAdClassActive`, `shouldArmPlayback`, `isVideoNaturallyEnded`, `isAutoplayToggleOn`, `isUserTypingElement`, `isScrolledBelowPlayer`, `computeCountdownMs`, `evaluateRedirectDecision`).
- **Cross-Browser Storage Compatibility Tests (`tests/storage-compat.test.js`):** `3/3` passed (Promise-based `browser.storage.local` in `popup.js` & `content.js`, `storage.onChanged`, and callback-based `chrome.storage.local` fallback).
- **AMO Manifest & Zero-PII Package Audit (`scripts/package.py`):** Passed (`dist/outrohome-firefox-0.1.1.zip`, `21,746` bytes, `12` runtime files, `browser_specific_settings.gecko.data_collection_permissions: {"required": ["none"]}`, `strict_min_version: "140.0"`, `incognito: "spanning"`).

## 2. Live Firefox (`about:debugging`) Manual QA Checklist
Load `manifest.json` temporarily via `about:debugging#/runtime/this-firefox` in Firefox `140.0+` and confirm:
- [ ] **Popup Persistence:** Changing `delaySeconds` (`0s`/`2s`/`3s`/`5s`/`10s`) or any guard toggle persists across popup close/reopen via `browser.storage.local`.
- [ ] **Natural Video End → Home:** Standard `/watch?v=...` playback reaching natural end shows the Shadow DOM toast and navigates to `https://www.youtube.com/` via `window.location.assign`.
- [ ] **Cancel & `Esc`:** Clicking **Cancel** or pressing `Esc` immediately aborts the countdown.
- [ ] **Autoplay ON Guard:** With YouTube Autoplay enabled, no redirect occurs; toggling Autoplay ON mid-countdown cancels the toast.
- [ ] **Playlist, Typing & Scroll Guards:** Watch pages with `list=`, active focus in comment/search inputs, or scrolled below `#movie_player` pause redirection.
- [ ] **Back-Button Non-Loop & Ad Yield:** Pressing Back from `https://www.youtube.com/` does not immediately re-trigger a redirect; active ads yield cleanly.
