# Wellnaq website

A static (no build step) website: 4 pages, shared CSS/JS, no framework.

## Brand system
- Colors and fonts are defined once at the top of `assets/css/style.css` as CSS variables: `--accent` (#2F41DD, Wellnaq Blue), `--accent-bright` (#CCF179, Wellnaq Lime), `--ink` (#1E1E1E charcoal), `--bg-warm` (#F3F4F7 soft grey), plus the `--grad-a/b/c` digital gradient used on the CTA bands.
- Typeface is Plus Jakarta Sans (headings) + Inter (body) throughout.
- The real Wellnaq logo (`assets/images/wellnaq-logo.png`) is used in every header and footer (2x size in the footer); `assets/images/wellnaq-icon.png` is the favicon.
- Small lime "organic blob" SVGs appear behind the homepage hero and CTA bands.

## Homepage hero
The hero image is no longer a static photo — it's a slideshow of six destinations (Japan, Thailand, Italy, Morocco, Brazil, United States), each an original SVG line-art scene built in `assets/js/hero-slideshow.js` (no stock photography, so no licensing to worry about). It's synced with the small "match" card, which rolls its percentage digits upward like an odometer each time the destination changes.

## Files
- `index.html`, `what-we-do.html`, `our-vision.html`, `contact.html` — the four pages
- `assets/css/style.css` — all styling
- `assets/js/main.js` — mobile nav, contact modal, scroll reveals, form submission
- `assets/js/ecosystem.js` — draws the "wellness universe, connected" diagram with particles flowing inward (blue = travel & hospitality, lime = wellness)
- `assets/images/` — your logo, icon, and the photos you provided, already resized and compressed for web
- `robots.txt`, `sitemap.xml` — SEO basics

## Before you go live
1. **Activate the contact form.** Every form now sends directly to **julian.wellnoww@gmail.com** via [FormSubmit](https://formsubmit.co) — no account or signup needed. The **first time** anyone submits any form, FormSubmit will send an activation email to julian.wellnoww@gmail.com with a confirmation link — that link must be clicked once before submissions start arriving normally. After that, every submission (from any of the 5 forms across the site) lands in that inbox as a neatly formatted table, with the visitor's own message. The site publicly displays **support@wellnaq.com** everywhere — julian.wellnoww@gmail.com never appears anywhere on the visible site, only inside the form's HTML.

2. **The homepage "Meet Wellnaq" section** now shows three static UI mockups (Home, Matching, Journey) built in the brand's blue/lime style — these are illustrative, not real screenshots. Swap them for actual app screenshots once you have a real product to show; the `.phone` / `.app-screen` markup in `index.html` is reusable for that.

3. **One extra photo wasn't used**: `assets/images/coworking-table-overhead.jpg` — feel free to drop it into any section you like.

4. **Update the domain** in the `<link rel="canonical">` and `<meta property="og:*">` tags once you know your live URL.

## Local preview
No installation needed. Just open `index.html` in a browser, or, if you have Python installed, run:
```
python3 -m http.server 8000
```
and visit http://localhost:8000
