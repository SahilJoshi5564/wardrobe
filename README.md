# Wardrobe

A private, on-device closet manager with optional Cloudflare-powered extras. Catalogue your clothes from photos, save outfits, log what you wear, get a daily outfit recommendation, and see what's worth buying next. Works fully offline; Cloudflare features are opt-in.

## What it does
- **Today** — a daily "Wardrobe recommends" outfit, aware of weekday vs weekend (and a manual vibe override), your wear history, and colour harmony. "Wear this today" logs it; shuffle re-rolls.
- **Closet** — photograph pieces (single, batch of up to 10, or "Scan a look" for a full-outfit photo once Cloudflare is connected).
- **Outfits** — build and save named outfits, or generate ideas from a rule-based stylist.
- **Log** — record what you wore; drives the recommender and wear stats.
- **Insights** — most/never-worn, palette and category breakdowns, "what to buy next", a week plan.
- **Settings** — storage health, Cloudflare endpoint, encrypted cloud backup, local JSON export/import.

## Cloudflare (optional)
Deploy the Worker in `/wardrobe-worker` (see its README), then paste its URL into
Settings → Cloud (Cloudflare). This unlocks:
- **Accurate photo scanning** — a vision model tags category/colour/pattern/fabric/occasion,
  and can detect every garment in a full-outfit photo so you pick which to add.
- **Encrypted cloud backup** — your closet is encrypted on your phone (AES-GCM, passphrase-derived
  key) before it's ever sent. The Worker only ever stores ciphertext; it cannot read your closet,
  and losing the passphrase means the backup can't be recovered by anyone, including us.

Without a Cloudflare endpoint set, the app works exactly as before: on-device colour detection,
manual tagging, and the local Export/Import JSON backup as your safety net.

## Storage & privacy
Everything lives in your browser's local database (IndexedDB) on your device by default. On launch
the app asks the browser to mark its storage as persistent. Some platforms (notably iOS) don't
always grant this, so use Settings → Export (or the encrypted cloud backup) regularly.

## Install
Host the folder anywhere static (Netlify, GitHub Pages, Cloudflare Pages), open the URL on your
phone, then Add to Home Screen (iOS: Safari → Share; Android: Chrome → Install).

## Files
- `index.html` — the whole app (HTML, CSS, JS in one file)
- `manifest.json`, `sw.js` — PWA manifest and offline service worker
- `icon-*.png` — app icons
- `../wardrobe-worker/` — the optional Cloudflare Worker (classify + encrypted backup)
