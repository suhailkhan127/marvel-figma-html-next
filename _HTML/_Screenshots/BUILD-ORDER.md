# Build / QA order — Marvel Orthodontics

**This file drives the build.** Reorder the rows below to set which pages are converted & QA'd first (top = highest priority). Phases 2–3 of the skill walk this list top-to-bottom. Tick a page's boxes as you finish it.

- `Built` = HTML/CSS coded and matches the screenshot.
- `QA` = passed the pixel-perfect gate at 1440/1024/768/390.

> Safe to edit by hand. The exporter will NOT overwrite this file on re-run, so
> your order and ticks survive. If you re-export and new artboards appear, add
> their rows here manually (see ARTBOARDS.md for their links).
>
> Mobile screenshots (`*-Mobile.png`) are **responsive references, not pages** — each page is one responsive build checked at 390 against its mobile shot.
>
> **Before Order 1:** read `Design System.jpg` (= Design Guide) and derive the CSS design tokens — colors, typography, spacing, buttons/headings. It is the design source of truth, **not a route to build**.

| Order | Page / artboard | Built | QA | Notes |
|---|---|---|---|---|
| 1 | Homepage | [x] | [x] | 13 sections built (topbar, header+offcanvas nav, hero, reasons card, treatments, problems, before/after smiles, costs, meet-doctors, CTA, follow-us, visit+map, tio footer). SCSS: _header/_footer/_home. Desktop 1440 pixel-matched; mobile 375 verified (no overflow, header fits, sections stack). NOTE: only one before.jpg/after.jpg asset pair exists so all 3 B&A cards share it. |
| 2 | Inset Page | [x] | [x] | Invisalign treatment page (`inset.html`, `_inset.scss`). 17 sections: hero, what-is (split), benefits grid, what-to-expect (split-rev), video band (PLAY VIDEO), FAQ accordion (2nd open, JS), how-to-look-after (split on tint). Lower marketing blocks REUSE homepage classes: treatments, marvellous-smiles (B&A), reviews (4-col, new), meet-doctors, team (3-card, new), costs, blog (2-card, new), CTA (+privacy note), follow, visit+map, footer. Desktop 1440 + mobile 375 verified: 0 overflow, 71 imgs load, all grids stack. Hero class = `.inset-hero` (reusable inner-page hero). Card/panel sections (benefits, FAQ, blog, costs) use `.container-lg` (1568px) per design; blog + costs are on grey/light panels (differ from homepage's plain 1304 versions). |
| 3 | Booking | [x] | [x] | `booking.html` + `_booking.scss`. 4 sections: hero-form (form left on peach tint — First/Last/Email/Phone inputs + Preferred Location radios Gordon/Hutsville + Book btn + privacy note; image right full-bleed `bg-form.jpg`), "What happens at your appointment?" (4-icon grid happens-01..04 + Book btn), "Prefer to see an orthodontist?" (reused `.split` on tint), shared footer. NO Visit/map band on booking. Desktop 1440 + mobile 375 verified: 0 overflow, 0 broken, form stacks above image on mobile. |
| 4 | Contact Page | [x] | [x] | `contact.html` + `_contact.scss`. 2 content sections: Visit Us + Map (shared `.visit` in `.visit--plain` variant — no tint card, `.container-lg`, rounded map + marker + locpick dropdown) and Book A Consultation (`.contact-book` rounded panel, image LEFT `bg-form.jpg` + form RIGHT reusing `.bform`). Shared footer. Desktop 1440 + mobile 375 verified: 0 overflow, 0 broken, both sections stack (media above form). |
| 5 | Location Page | [x] | [x] | `location.html` + `_location.scss`. 3 content sections: Location detail + map (reuses `.visit--plain` layout; `.loc-info` = Gordon heading + address + phone + Mon-Fri hours + maps link, no dropdown), "How To Get Here" (3-col: Car Parking/Train/Bus with `location-1/2/3.svg` icons), Book A Consultation (reused `.contact-book` panel). Shared footer. Desktop 1440 + mobile 375 verified: 0 overflow, 0 broken, all stack. |
| 6 | Costs | [x] | [x] | `costs.html` + `_costs.scss`. inset-hero (Costs) + "Libero aliquam quis proin" (reused `.happens` 4-icon) + **Orthodontic Budget Calculator** (interactive JS: freq tabs Monthly/Biweekly/Weekly, cost/deposit/timeframe sliders+inputs, green result box Pay Monthly/Pay In Full, live $ per-period + instalments) + CTA + follow + visit + footer. Desktop+mobile verified; calc JS tested. |
| 7 | Meet the Team | [x] | [x] | `meet-team.html` + `_meet-team.scss`. inset-hero + 6-card team grid (reused `.tmcard`, clickable) + **bio modal** (`.tmodal`, JS open/close, populated from card data-attrs) + CTA + visit + footer. Verified. |
| 8 | Meet the Team - Popup | [x] | [x] | Built into meet-team as `.tmodal` (`#team-modal`) — opens on card click, name/quals/bio from data attrs, close via X/overlay/ESC. |
| 9 | Blog | [x] | [x] | `blog.html`. inset-hero (Blog) + 6 blog cards (reused `.bcard`, 2-col; one `blog-sample.jpg` terracotta placeholder) + CTA + follow + visit + footer. Verified. |
| 10 | Blog - Details | [x] | [x] | `blog-details.html` + `_blog-details.scss`. Article (`.article` centered 900px: title/lead/featured img/body/← BACK) + Related Posts (grey band, 2 `.bcard`) + CTA + visit + footer. Verified. |
| 11 | Dentist Referral | [x] | [x] | `dentist-referral.html` + shared `_forms.scss` (`.rform`). inset-hero + form (Dentist's Details + Patient Details fieldsets, DOB 3-selects, file drop zone, Submit) + CTA + footer. Verified. |
| 12 | Patient Form | [x] | [x] | `patient-form.html` (reuses `.rform`). inset-hero + Patient Details + Dental History (Y/N radios) + Practice Related (checkboxes) + Submit + footer. Verified. |
| 13 | Thank You | [x] | [x] | `thank-you.html` (noindex). Thank-you message (tint) + video band (reused `.videoband`) + "What happens" (reused `.happens`) + CTA + footer. Verified. |
