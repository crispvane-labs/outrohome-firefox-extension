# OutroHome for YouTube™ — Mozilla Add-ons (AMO) Listing Copy

**Maintainer:** OutroHome Contributors  
**License:** MIT

## 1. Name (max 50 chars)
`OutroHome for YouTube™` *(22 chars)*

## 2. Summary (max 250 chars)
`Returns you to a freshly loaded YouTube™ homepage after a video ends, with safe guards for ads, playlists, and comments.` *(121 chars)*

## 3. Description (AMO Store Listing)

Finishing a single YouTube™ video often leaves you staring at end-screen suggestions or getting pulled into an unintended rabbit hole. OutroHome for YouTube™ gently returns you to a freshly loaded YouTube™ homepage after a watch-page video finishes naturally—helping you browse intentionally while staying strictly out of the way when you are watching ads, playlists, or reading comments.

### Key Features
- **Full Homepage Refresh:** Navigates cleanly to `https://www.youtube.com/` using standard navigation (`window.location.assign`), keeping your browser Back button history intact.
- **Cancellable Countdown Toast:** Displays an accessible bottom-right countdown banner (`0s`, `2s`, `3s` default, `5s`, or `10s`) with a one-click **Cancel** button and `Esc` keyboard shortcut.
- **Always-On Core Safeguards:** Yields automatically to pre-roll/mid-roll/post-roll ads (`400 ms` minimum settle window), Back-button revisits, Picture-in-Picture mode, and open modal/consent dialogs.
- **Configurable Popup Guards:** Pause automatically in playlists (`list=` / queue panel), when YouTube™ Autoplay is ON, while typing comments or searches (including Shadow DOM inputs), or when scrolled down into descriptions/comments.
- **Zero-Data Privacy:** Requests only `storage` permission to save your local preferences (`outrohomeSettings`). Collects, logs, and transmits zero browsing history, video IDs, or personal data (`data_collection_permissions: ["none"]`).

### Trademark & Non-Affiliation Disclaimer
OutroHome for YouTube™ is an independent third-party utility maintained by OutroHome Contributors under the MIT License. It is not affiliated with, endorsed by, or sponsored by Alphabet Inc., Google LLC, YouTube, Mozilla Corporation, or Mozilla Foundation. YouTube™ is a trademark of Google LLC.

### Warranty & Consumer Law Notice
To the maximum extent permitted by applicable law, this software is provided "AS IS" under the MIT License without warranties of any kind. Nothing in this notice excludes, restricts, or modifies any non-excludable consumer guarantee under the Australian Consumer Law (Schedule 2 to the *Competition and Consumer Act 2010* (Cth)) or other applicable law.

## 4. Suggested AMO Form Fields
- **Categories:** `Feeds, News & Blogging` or `Other` / `Appearance` (choose up to 2; e.g., `Other` + `Appearance` or `Tabs`)
- **Tags:** `youtube`, `productivity`, `homepage`, `redirect`, `focus`, `privacy`
- **License:** `MIT License`
- **Privacy Policy URL:** `<Your published Privacy Policy URL>`
- **Support / Homepage URL:** `<Your public repository or support URL>`
- **Source Code Upload Required?:** **No** (all JavaScript files are unminified, human-readable vanilla ES with zero bundlers or transpilers).
