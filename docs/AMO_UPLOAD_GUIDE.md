# OutroHome for YouTube™ — Firefox AMO Upload & Listing Guide

**Maintainer:** OutroHome Contributors  
**License:** MIT

## Step 1: Test Locally in Firefox (`about:debugging`)
1. Open Firefox Desktop (`140.0` or newer).
2. Visit `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on...** and select `manifest.json`.
4. Verify popup toggles, countdown toast, `Esc` / Cancel, Autoplay pause, and `https://www.youtube.com/` navigation.

## Step 2: Build & Audit the Release Package
1. Run `node --test tests/guard-logic.test.js` (`11/11` pass).
2. Run `python3 scripts/package.py` to produce `dist/outrohome-firefox-0.1.1.zip` (`< 200 MB` AMO limit).

## Step 3: Submit on Mozilla Add-ons (AMO) Developer Hub
1. Sign in to `https://addons.mozilla.org/developers/addon/submit/distribution`.
2. Select **On this site** (listed publicly on AMO).
3. Upload `dist/outrohome-firefox-0.1.1.zip` and confirm automated validation passes with 0 errors.
4. Select **Firefox** (Desktop) compatibility; when asked if a separate source-code archive is needed, select **No** (code is unminified plain vanilla JS).
5. Fill out the listing details from `docs/AMO_LISTING_COPY.md`, upload screenshots from `store-assets/` (skipping any Chrome-specific promo tile if not needed), and submit for AMO review.
