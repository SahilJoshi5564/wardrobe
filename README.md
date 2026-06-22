# Wardrobe — closet manager (installable mobile app)

A full mobile app for cataloguing clothes, logging what you wear, getting outfit ideas, planning your week, and spotting wardrobe gaps. It's a PWA: one link installs on Android **and** iPhone, runs full-screen, and works offline. Everything runs on-device — no accounts, no API keys, no per-use cost, nothing uploaded anywhere.

## Files
- `index.html` — the whole app
- `manifest.json`, `sw.js`, `icon-*.png` — install + offline support

---

## Sharing it (Android + iOS)

Host the folder once at a URL, then share that link. Anyone who opens it can install it and use it independently — their closet stays private on their own phone.

**Host it (free, ~2 min):**
1. Create a free account on Netlify, Cloudflare Pages, or GitHub Pages.
2. Upload this folder (on Netlify: drag it onto app.netlify.com/drop *after logging in* so it stays up permanently — anonymous drops expire in an hour).
3. You get a link like `https://your-wardrobe.netlify.app`. Share it however you like.

**What your users do:**
- **Android (Chrome):** open the link -> tap "Install app" / menu -> "Add to Home screen".
- **iPhone (Safari):** open the link -> Share -> "Add to Home Screen". (Must be Safari, not Chrome, on iOS.)

It then behaves like a downloaded app: home-screen icon, full-screen, offline. Clothes, photos, and wear logs save locally via IndexedDB.

---

## What the app does

- **Closet:** searchable, filterable grid of every piece, with photos. Tap any piece to view, edit, mark "wore this today", or delete.
- **Add (up to 10 photos at once):** snap or upload photos. The app reads each photo's dominant colour on-device and files the piece automatically; you tap to set category/fabric/occasion and refine. No internet needed.
- **Log:** pick a date, tap what you wore, save. Full wear history.
- **Stylist (on-device, free):** a rule-based engine builds outfit combinations (matching tops/bottoms/dresses by colour harmony), a 7-day plan, and a wardrobe-gap shopping list — instantly, offline.
- **Insights:** counts by category and occasion, colour palette, most-worn and never-worn pieces.

---

## Your data
- Everything (pieces, photos, wear logs) lives on-device in IndexedDB. No server, no account, nothing shared between users.
- Settings -> **Export** downloads a JSON backup including photos and logs; **Import** merges it back — use it to move between phones.

## Customising
Attribute lists (categories, colours, fabrics, occasions) and the colour-matching rules are plain arrays/functions near the top of the `<script>` in `index.html`. Theme colours and fonts are CSS variables in `:root`.
