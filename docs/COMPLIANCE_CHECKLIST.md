# OutroHome for YouTube™ (Firefox MV3) — Compliance Checklist

**Maintainer:** OutroHome Contributors  
**License:** MIT

- [x] **Manifest V3 & Gecko Settings:** `manifest_version: 3`, `browser_specific_settings.gecko.id` GUID, `strict_min_version: "140.0"`, `data_collection_permissions.required: ["none"]`, `incognito: "spanning"`.
- [x] **AMO Package Limit:** `dist/outrohome-firefox-0.1.1.zip` is well under Mozilla's `200 MB` `.zip` limit.
- [x] **Readable Source Policy:** Plain unminified vanilla JS with zero bundlers, zero dynamic code evaluation, and zero remote scripts.
- [x] **Least Privilege:** Requests only `storage` permission and injects content scripts strictly on `https://www.youtube.com/*` (`all_frames: false`).
- [x] **Zero-PII Architecture:** Stores only local boolean/numeric user preferences; zero personal data, video IDs, or URLs collected or transmitted.
- [x] **YouTube™ / Alphabet & Trademark Compliance:** Read-only ad detection (`400 ms` minimum settle delay), compatibility naming (`for YouTube™`), original non-infringing icons, and explicit non-affiliation disclaimer.
