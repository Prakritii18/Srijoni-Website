# CLAUDE.md — Srijoni Website Project Memory

> **IMPORTANT FOR CLAUDE:** Read this file at the start of every session or when resuming after a break. Update the "Current Status" and "Task Log" sections after completing any work.

---

## Project Overview

**Website:** Srijoni Cultural Society — single-page website for a Bengali cultural association.
**Primary purpose:** Showcase Durga Puja celebrations, social/CSR activities, enable membership sign-ups, and accept donations.
**File location:** `/Users/ayushbhatti/Desktop/Ayush_work/Srijoni/index.html`

---

## Client

- **Name:** Amardeep (last name unknown)
- **Role:** Representative / decision-maker for Srijoni Cultural Society
- **Developer:** Ayush (Ash) Bhatti — ayushvb99@gmail.com
- **Communication style:** Non-technical; may over-request features, open to developer guidance on feasibility.
- **Point of contact for content:** Amardeep; a person named Surojit previously managed the domain.

---

## Design System

| Token | Value |
|---|---|
| `--gold` | `#C8922A` |
| `--deep-red` | `#8B1A1A` |
| `--saffron` | `#E8650A` |
| `--cream` | `#FDF6E3` |
| `--dark` | `#1A0A00` |
| `--text-dark` | `#2C1810` |
| `--text-muted` | `#6B4423` |
| Body bg | `#0D0500` (near-black brown) |

**Fonts:**
- `Playfair Display` — headings, logo, quotes (serif, italic)
- `Inter` — body, labels, UI (sans-serif)

**Aesthetic:** Dark, luxurious, warm gold tones. Subtle animations. Cultural/devotional feel.

---

## Required Website Sections (from Amardeep's brief)

### a. Hero Section
- [x] Strong visual (canvas particle animation; video background slot ready)
- [x] Video placeholder (client to supply footage of Bengali culture, Durga Puja, Tagore, cuisine, CSR)
- [x] CTA: "Know More" → scrolls to #about
- [x] CTA: "Become a Member" → scrolls to #join

### b. Navigation Tabs
- [x] About Us
- [x] Puja
- [x] Social Activities
- [x] Gallery
- [x] Sponsors
- [x] Join Us
- [x] Contact Us
- [x] Donate (button style)

### c. About Us
- [x] Brief intro to Srijoni Cultural Society
- [x] "President's Message" button → floating modal/popup

### d. Puja Section
- [x] What is Durga Puja?
- [x] Significance & Prominence (Mahalaya, Navaratri, Dashami)
- [x] The Most Sacred Days (existing timeline)
- [x] Key Attractions
- [x] **Durga Puja 2026** dedicated sub-section:
  - [x] Invitation
  - [x] Puja Schedule
  - [x] Key Attractions
  - [x] Cultural Programme
  - [x] Venue Map & Location (Google Maps embed placeholder)

### e. Social Activities
- [x] Brief community intro
- [x] Activity cards: Rabindra Jayanti, Blanket Drive, Cloth Distribution Drive, Mahalaya Ceremony

### f. Gallery
- [x] Tab 1: Durga Puja Events
- [x] Tab 2: Social & Community Activities

### g. Sponsors
- [x] Sponsor logo grid (placeholder cards, real logos to be added)

### h. Join Us
- [x] Full membership/volunteer registration form (name, email, phone, city, type)

### i. Contact Us
- [x] Address, phone, email, social links
- [x] Map embed placeholder

### j. Donate
- [x] Dedicated donate section with UPI/bank placeholder

### k. Footer
- [x] Social media links
- [x] Quick links (all major nav tabs)
- [x] Privacy Policy (modal placeholder)
- [x] Refund Policy (modal placeholder)
- [x] Terms & Conditions (modal placeholder)
- [x] Contact details
- [x] FAQ section (accordion)
- [x] Society Registration Number (placeholder — get from Amardeep)
- [x] Darpan Registration Number (placeholder — get from Amardeep)

---

## Technical Requirements

- [x] Fully mobile responsive (hamburger menu)
- [x] Scroll animations (Intersection Observer)
- [x] SEO meta tags (title, description, keywords, OG, Twitter Card)
- [x] JSON-LD structured data (AEO/GEO)
- [x] Proper heading hierarchy (H1 → H2 → H3)
- [x] Alt text on all images
- [x] Favicon (generated from client-provided logo, 2026-08-07)
- [ ] Sitemap (to be generated when domain is finalized)
- [ ] Payment gateway integration (future scope)

---

## Pending / Awaiting from Client

1. **Cultural programme details** — performers, timings, event names for Puja 2026 (Amardeep said he'll share later)
2. **Gallery photos** — Puja events + social activity photos not yet received (note: Rabindra Jayanti and Cloth Distribution Drive activity cards under Social Activities still lack matching photos — folder only had 2 of 4 needed images)
3. **Domain situation** — clarify current host, discuss GoDaddy transfer
4. **Microsoft 365 email** — purchase after domain transfer is done
5. **Community stats** — years active, number of members (currently using placeholder numbers)

## Confirmed / Filled In

- ✅ Logo: `assets/logo.png` — gold/orange gradient version client provided pre-built for dark backgrounds (already transparent, no processing needed), swapped in 2026-08-07 replacing the earlier red/black version. Same filenames throughout (`favicon.ico`, `apple-touch-icon.png`, `logo-mark.png`) so no HTML changes needed on swap. Used in nav ("Cultural Society" set beneath), footer brand block, and preloader.
- ✅ Video: `assets/hero-video.mp4`
- ✅ Society Reg. No.: GBN/04523.2019-2020
- ✅ Darpan Reg. No.: UP/2023/0373568
- ✅ Registered Address: E1046, Gaur Grandeur, Sector 119, Noida 201301
- ✅ Durga Puja Venue: Gaur Grandeur Park, Sector 119, Noida
- ✅ Google Maps (venue): https://maps.app.goo.gl/1TZEzbAE6NjicXj2A (given 2026-08-08, used for the Contact and Puja-2026 sections; the older https://maps.app.goo.gl/ZNeue7AoT9q7Q8fa7 link is still used on the embedded iframe map itself)
- ✅ Puja 2026 dates (detailed schedule provided 2026-08-08, supersedes the earlier placeholder table): Shashthi 16 Oct · Saptami 17 Oct · Ashtami 18 Oct · Sandhi Puja 19 Oct (its own day, not combined with Ashtami as previously assumed) · Navami 20 Oct · Vijoya Dashami + Visarjan 21 Oct. Full per-day ritual timings are in the Puja Schedule tab (`#tab-schedule`) in index.html.
- ✅ Contacts (given 2026-08-08, now the primary listing in the Contact Us section, replacing the single generic phone number): Amitabha Ganguly, President — 98109 98868 · Prashant Malik, Secretary — 99357 19944 · Anindita Bhatti, Public Relations — 99100 54338
- ✅ Email: connect@srijoni.org
- ✅ Facebook: https://www.facebook.com/durgapujanoida119/
- ✅ Instagram: https://www.instagram.com/srijoni119/
- ✅ YouTube: https://youtube.com/@teamsrijoni300?si=nHIh_wpvfZN8K6af
- ❌ WhatsApp link removed from the Contact Us section per client request 2026-08-08 (also removed from footer social icons 2026-08-08)
- ✅ President: Amitabha Ganguly. Full message + headshot (`assets/president-photo.jpg`) provided 2026-08-08 and placed in the President's Message modal (photo first, then message, then name/title signature).
- ✅ UPI: `assets/upi-qr.png` QR code provided 2026-08-08, used in the Donate section (replaced "UPI ID: To be updated").
- ✅ Bank: Srijoni Cultural Society, A/c 250601001734, IFSC ICIC0002506 (ICICI Bank)

---

## Domain & Email Notes

- Domain was purchased by "Surojit" (unknown platform); cPanel access is complicated.
- Amardeep asked about transferring to GoDaddy — this is reasonable, but:
  - Need to get EPP/auth code from current registrar
  - Wait for domain unlock period
  - Transfer can take 5–7 days
- Microsoft 365 custom email should be set up AFTER domain transfer is complete.

---

## Task Log

| Date | Task | Status |
|---|---|---|
| 2026-06-22 | Read client brief from Amardeep | ✅ Done |
| 2026-06-22 | Created CLAUDE.md project memory | ✅ Done |
| 2026-06-22 | Expanded index.html with full site structure | ✅ Done |
| 2026-07-04 | Filled in client-provided details (reg numbers, venue, dates, contacts, socials, bank) | ✅ Done |
| 2026-08-04 | UI/UX polish pass: replaced all emoji icons (contact, activity cards, sacred-days cards, footer social) with custom SVG icons; added focus-visible states, prefers-reduced-motion support, larger/keyboard-accessible hamburger, converted membership/donate option `div`s to real `<button>`s with `aria-pressed`; glass-blur nav on scroll, card hover/shadow polish, back-to-top button; raised several low-contrast muted-text opacities (footer, gallery, sponsors, labels) for readability | ✅ Done |
| 2026-08-04 | Motion pass: added a reusable `.stagger` system (scale/fade/drop/tilt variants) for card grids (pillars, sig-cards, activities, mosaic, sponsors, donate, membership, FAQ, contact); alternating left/right slide-in for the sacred-days timeline; staged hero load-in animation + scroll parallax on hero content/video; fade transition on Puja/Gallery tab switches; fixed a bug where motion inside initially-hidden tab panels would never trigger (added `revealNow()` helper) | ✅ Done |
| 2026-08-07 | Full "10k portal" motion rebuild (same approved gold/deep-red/cream palette & Playfair+Inter fonts — no brand deviation): preloader, film-grain overlay, custom cursor (desktop), floating glass-pill nav on scroll, split-word hero headline reveal + hero ticker marquee, magnetic CTA/nav buttons, animated count-up stats, scroll-progress-filled sacred-days timeline, scroll-progress ring on back-to-top, auto-scrolling sponsors marquee, rotating rangoli motifs (About/Donate), refined tab-switch/hover/focus micro-interactions. All still zero-dependency vanilla HTML/CSS/JS (no build step, no external JS libs) for hosting portability; single `index.html`. Corrected schedule table to show Visarjan as its own row (21 Oct) separate from Dashami (20 Oct), matching confirmed dates. Verified: balanced tags, no duplicate IDs, every onclick handler/getElementById target resolves, all confirmed facts (reg numbers, venue, dates, bank, socials) carried over unchanged. Local file only — not pushed to GitHub. | ✅ Done |
| 2026-08-07 | Integrated client-supplied logo (uploaded PNG, flattened on white): auto-removed white background via alpha-keying + unmultiply (no white halo on dark bg), cropped/exported `assets/logo.png` (full lockup), `assets/logo-mark.png` (icon-only), `assets/favicon.ico`, `assets/apple-touch-icon.png`. Replaced nav text wordmark with logo image + "Cultural Society" set beneath it (per client instruction); replaced footer brand wordmark with the same logo image; replaced preloader's letter-animation with a logo scale/fade-in. Resolves the previously-pending favicon item. | ✅ Done |
| 2026-08-07 | Fixed real page-centering bug reported by client (every section shifted left in Chrome/Edge): a prior edit had left `html{padding-left:var(--sbw,0px)}` referencing a JS variable that was never set (dead code from an earlier reverted fix), so the intended scrollbar-compensation was silently inactive. Restored `scrollbar-gutter:stable both-edges` on `html`. Verified via a real HTML parser (tag-stack, not just open/close counts) that there's no nesting bug; confirmed the back-to-top button (`position:fixed`) mechanically cannot cause the shift client suspected. | ✅ Done |
| 2026-08-07 | Client shared a Canva link (`Srijoni Landing Page` design, owned by Amardeep Bardhan) via Chrome extension — turned out to be a 4.8s logo-reveal video (`Srijoni Logo Animation Clean - Final.mp4`, 3840×2160, flat white bg RGB 253/253/253) rather than a static image. Initially misread as intended for the hero background and swapped into `assets/hero-video.mp4` — client corrected this (it was meant for the "landing page" i.e. the preloader, matching prior session's terminology). Reverted `hero-video.mp4` to the original 1280×720/10s cultural footage; staged the new clip as `assets/preloader-video.mp4` and rebuilt the preloader around it: replaced the static `.pre-logo` image + separate "Cultural Society" caption with a `<video>` (dropped the caption since it's baked into the clip), cropped to a square via `object-fit:cover` to trim the wide white margins in the source canvas, and changed the preloader's hide-timer from a fixed 1.7s to firing on the video's `ended` event (~4.8s) with a safety-timeout fallback and reduced-motion support preserved. Background stays white-on-load as the client explicitly accepted that tradeoff. | ✅ Done |
| 2026-08-07 | Follow-up polish on the preloader video: made it true full-bleed (`position:absolute;inset:0;object-fit:cover` instead of a small centered/cropped box) per client request. Re-trimmed from the original source to a clean 3s cut (`assets/preloader-video-3s.mp4`, re-encoded not re-compressed from the 4.8s file) — note `assets/preloader-video.mp4` (the old 4.8s version) is now unused but left in place since files in this folder can't be deleted by Claude once written; `preloader-video-3s.mp4` is the one actually referenced. Added a smooth white→dark handoff so the cut from the video's white background to the site's dark theme isn't a raw flash: on video `ended`, the loading bar fades, the video gently scales/blurs, and a dark iris (`.pre-wipe`, expanding `clip-path:circle()`) sweeps in from center before the whole preloader unmounts — by the time it's removed the visible color already matches the dark site underneath, so the final reveal is seamless. Respects `prefers-reduced-motion` (skips straight to the end state). | ✅ Done |
| 2026-08-07 | Client asked to lengthen the preloader video from 3s to 4s. Re-trimmed from the original source (not from the 3s file) to `assets/preloader-video-4s.mp4`, updated the `<source>` reference and the safety-fallback timer (3500ms → 4500ms). `preloader-video-3s.mp4` and `preloader-video.mp4` (4.8s) are both now orphaned/unused — same "can't delete once written" limitation, harmless but noting for cleanup if ever moved to a fresh repo. | ✅ Done |

---

## Task Log (continued)

| Date | Task | Status |
|---|---|---|
| 2026-08-08 | Rebuilt the Puja 2026 "Cultural Programme" tab with the client's full day-by-day lineup (Panchami through Dashami), reusing the Puja Schedule tab's card/list styling for visual consistency between the two tabs. Corrected obvious typos in the source text (year "2025"→2026, "Thrusday"→Thursday, "21th"→21st) and renamed the 19th's label to "Ashtami / Sandhi Puja" to match the naming already used in the Schedule tab, since the client's list said "Ashtami" for both the 18th and 19th which would have contradicted the schedule tab's Sandhi-Puja-as-its-own-day structure set up earlier the same day. | ✅ Done |
| 2026-08-08 | Rebuilt Venue & Map tab as a 2-panel layout (map left, "Direction to Venue" button right → opens Google Maps driving directions via `/maps/dir/?api=1&destination=...&travelmode=driving`). First pass used the free iframe embed with a CSS-positioned red pin overlay (approximate placement); then upgraded to the Google Maps JavaScript API for an exact-coordinate pin, but that needs a Maps API key the client doesn't have set up yet — client said to leave it and just show the plain map for now. Reverted to the original dark-filtered iframe embed with no custom pin/label overlay, and removed the now-unused `initVenueMap()` JS, `venue-pin*` CSS, and the placeholder API script tag. Left panel is just the plain Google Maps embed; right panel still has the venue address + Direction to Venue button. | ✅ Done |
| 2026-08-08 | Rebuilt Contact Us section: removed the Google Maps iframe from the right panel entirely; replaced the layout with a centered header + a 2x2 `.contact-items-grid` (Registered Address, Durga Puja Venue [hyperlinked to the new Maps link], Phone No. [3 named committee members with `tel:` links], Email); replaced the old text-label social row with an icon-based row (reusing the footer's icon style) for Facebook/Instagram/YouTube only — WhatsApp removed from this section (still present in the footer, untouched). Removed all now-dead `.contact-map`/`.social-link`/`.social-links-row` CSS and the `.contact-grid` reference in the 900px responsive breakpoint. Validated: 0 HTML errors, old class names confirmed fully removed via grep. | ✅ Done |
| 2026-08-08 | Contact Us follow-up: client said the boxed `.contact-item` cards used too much space — replaced the bordered/background boxes with a simpler single-column bordered-list layout (`.contact-items-wrap` narrowed to 760px, no card background/border, just a bottom-border divider between rows); made the "Gaur Grandeur Park" venue link visually distinguishable (gold + underline) since `color:inherit` had made it look like plain text. Then split into 2 columns per client request (left: Registered Address, Durga Puja Venue, social icons; right: Phone No., Email) and gave the icons a visible gold circular badge background (`.contact-icon` border-radius:50%, `rgba(gold,0.12)` fill) since the plain gold-on-dark icons weren't reading as visible; had to scope the social-icon color override as `.footer-social.contact-social` (compound selector) rather than `.contact-social` alone, since a single-class selector defined earlier in the stylesheet was being overridden by the later `.footer-social a` rule of equal specificity. | ✅ Done |
| 2026-08-08 | Removed the amount-selector card grid (₹500/₹1,000/₹2,500/Custom buttons) from the Donate section per client request — deleted the `.donate-options`/`.donate-opt`/`.donate-amount`/`.donate-label` CSS, the `selectDonate()` JS function, and all references to it (focus-visible selector list, `.stagger` query in the magnetic-cursor init, the 600px responsive rule). Centered the "Support us" label (same `.text-center` flex-centering fix used elsewhere), replaced the description copy, and replaced the "UPI ID: To be updated" bank row with an actual 100×100px UPI QR code image (`assets/upi-qr.png`, client-supplied, cropped to square) styled with a white padded frame so the QR reads correctly against the dark background. | ✅ Done |
| 2026-08-08 | Global section spacing: reduced `section{padding}` top/bottom from 7rem→4rem desktop and 4.5rem→2.8rem on the ≤700px breakpoint, per client request to tighten vertical rhythm sitewide (left/right padding unchanged). Fixed a background-color mismatch where `.join{background:linear-gradient(135deg,#100400,#1A0800)}` was visibly lighter/different than the flat `var(--bg)` (`#0D0500`) used by the adjacent `.social` section — changed `.join` to use `var(--bg)` directly so the two sections now match exactly. | ✅ Done |
| 2026-08-08 | Footer updates: changed the tagline under the logo to "Celebrating Culture. Serving Community."; removed the WhatsApp icon from the footer social row (Facebook/Instagram/YouTube only now, matching the Contact section); gave the previously-identical `href="#"` Policy links (footer column + bottom legal bar) unique anchors (`#privacy-policy`, `#refund-policy`, `#terms-conditions`) while keeping their `onclick` modal behavior; replaced the single old placeholder phone number in the footer Contact column with all 3 committee `tel:` numbers (no names, per client request — names are already in the main Contact Us section). | ✅ Done |
| 2026-08-08 | Nav header alignment pass: fixed the logo appearing vertically off-center when scrolled — the two-line lockup (logo image + "Cultural Society" caption below it) was being centered as a whole block, which visually pushed the image itself above true center since the caption's height only extends downward. Tried adding a matching invisible `padding-top` above the image to rebalance it, then client asked to move the logo back up, so that padding was removed again (net: no padding-top, same as original). Iterated on the Donate nav link/button several times per client feedback — tried an `inline-flex` self-centering fix, was asked to undo it, then asked to increase the pill's height and center the text (padding 0.55rems→0.85rem top/bottom + `inline-flex` centering), then nudge it down 4px, then told to remove the down-nudge so it sits on the same line as the other tabs, and finally asked to remove the gold pill background entirely — Donate is now a plain text link identical in style/alignment/font-size to the other nav tabs (Contact, etc.), just linking to `#donate`. | ✅ Done |
| 2026-08-08 | Filled in the real President's Message modal: replaced the placeholder generic text with Amitabha Ganguly's full supplied message (Srijoni's history since 2012, non-profit registration, 14th year of Durga Puja, invitation to the Sector 119 pandal, Jai Maa Durga closing), added his headshot (`assets/president-photo.jpg`) as a circular photo shown first at the top of the modal (client requirement: image before message), and changed the signature block to show his name and title ("Amitabha Ganguly" / "President") instead of the generic "— President, Srijoni Cultural Society" line. Removed the now-unused `.modal-subtitle` CSS rule since the subtitle line was replaced by the photo+signature treatment. | ✅ Done |
| 2026-12-24 | Moved the home page to Durga Puja 2027 (Shashthi Tue 5 Oct to Dashami Sun 10 Oct, Sandhi Puja Fri 8 Oct, Panchami Mon 4 Oct): countdown, schedule tabs, calendar download, FAQ, president's message (15th year), SEO tags. Removed 2026 timings; both schedule tabs say "Timings to be announced". Puja venue is now "Srijoni Durga Puja Park, Sector 119, Noida" (https://maps.app.goo.gl/Rcbm4jYT66W8CvHi9), superseding the venue and 2026 dates listed above. Register link (allevents) unchanged, 2027 link pending. | ✅ Done |

**Last session (2026-08-07):** Rebuilt `index.html` with a significantly upgraded motion/interaction layer for a more premium feel, using `ui-ux-pro-max` guidance and 21st.dev component inspiration for craft direction — kept the site's approved colors/fonts/content intact (no brand or copy regressions). Still a single dependency-free HTML file. Still waiting on everything in "Pending / Awaiting from Client" below before those placeholders (photos, sponsor logos, president's name, favicon, UPI ID) can be replaced with real content.

**Previous session (2026-08-04):** Ran a UI/UX improvisation pass on the existing site — accessibility, icon system, and micro-interaction polish. No structural/content changes; all edits stayed local (not pushed to GitHub).

**Previous session (2026-06-22):** Built out the full expanded single-page website from the initial skeleton. All sections are now stubbed out with placeholder content. Next steps are to get real content from Amardeep (see "Pending" list above) and fill in the placeholders.

**Next priorities:**
1. Get registration numbers, president's name/message, and venue details from Amardeep
2. Add real gallery photos when available
3. Set up domain transfer and email
4. Eventually: payment gateway for donations and membership
