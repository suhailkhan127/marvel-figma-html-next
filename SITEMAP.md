# Marvel Orthodontics — Sitemap (for Next.js conversion)

Source: live site `https://www.marvelorthodontics.com.au/sitemap.xml` (29 URLs)
+ `/about-us/blog` (in nav, not in sitemap.xml). Total **30 routes**.

Legend — **Template**: which Stage-1 HTML file the route reuses.
`inset` = generic detail/landing template (`_HTML/inset.html`, `.inset-hero` + split/happens/treat/etc.).

---

## Primary nav

### New Patients — dropdown
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 1 | /new-patients | `/new-patients` | inset |
| 2 | /new-patients/patient-journey | `/new-patients/patient-journey` | inset |
| 3 | /new-patients/problems-we-can-solve | `/new-patients/problems-we-can-solve` | inset |
| 4 | /new-patients/orthodontist-vs-dentist | `/new-patients/orthodontist-vs-dentist` | inset |
| 5 | /new-patients/faqs | `/new-patients/faqs` | inset (FAQ accordion) |
| 6 | /new-patients/patient-form | `/new-patients/patient-form` | patient-form |

### Treatments — dropdown
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 7 | /treatments | `/treatments` | inset |
| 8 | /treatments/invisalign | `/treatments/invisalign` | inset |
| 9 | /treatments/braces | `/treatments/braces` | inset |
| 10 | /treatments/child-orthodontics | `/treatments/child-orthodontics` | inset |
| 11 | /treatments/spark-aligners | `/treatments/spark-aligners` | inset |

### Standalone nav items
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 12 | / | `/` | home |
| 13 | /marvellous-smiles | `/marvellous-smiles` | inset (before/after gallery) |
| 14 | /cost | `/cost` | costs |

### About Us — dropdown
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 15 | /about-us | `/about-us` | inset |
| 16 | /about-us/meet-our-orthodontists | `/about-us/meet-our-orthodontists` | meet-team (+ bio popup) |
| 17 | /about-us/meet-our-team | `/about-us/meet-our-team` | meet-team (+ bio popup) |
| 18 | /about-us/our-community | `/about-us/our-community` | inset |
| 19 | /about-us/blog | `/about-us/blog` | blog (listing) |
| 19b | /about-us/blog/[slug] | `/about-us/blog/[slug]` | blog-details |

### Contact Us — dropdown
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 20 | /contact-us | `/contact-us` | contact |
| 21 | /contact-us/gordon | `/contact-us/gordon` | location |
| 22 | /contact-us/hurstville | `/contact-us/hurstville` | location |

---

## Booking (header CTA)
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 23 | /book-a-consultation | `/book-a-consultation` | booking |
| 24 | /book-a-consultation/orthodontic-consultation | `/book-a-consultation/orthodontic-consultation` | booking |
| 25 | /book-a-consultation/free-invisalign-consultation | `/book-a-consultation/free-invisalign-consultation` | booking |

## Standalone / referral
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 26 | /dentist-referrals | `/dentist-referrals` | dentist-referral |
| 27 | /orthodontic-consultation-mandarin | `/orthodontic-consultation-mandarin` | inset or booking (Mandarin landing) |

## Footer — legal
| # | Live URL | Next.js route | Template |
|---|----------|---------------|----------|
| 28 | /privacy-policy | `/privacy-policy` | inset (rich text) |
| 29 | /terms-and-conditions | `/terms-and-conditions` | inset (rich text) |
| 30 | /cookies-policy | `/cookies-policy` | inset (rich text) |

Also present: `/thank-you` (Stage-1 has `thank-you.html`) — form success page, not in live sitemap.

---

## Next.js App Router — target file tree
```
app/
  layout.tsx                         # <html>, header, footer, global CSS
  page.tsx                           # / (home)
  book-a-consultation/
    page.tsx
    orthodontic-consultation/page.tsx
    free-invisalign-consultation/page.tsx
  new-patients/
    page.tsx
    patient-journey/page.tsx
    problems-we-can-solve/page.tsx
    orthodontist-vs-dentist/page.tsx
    faqs/page.tsx
    patient-form/page.tsx
  treatments/
    page.tsx
    invisalign/page.tsx
    braces/page.tsx
    child-orthodontics/page.tsx
    spark-aligners/page.tsx
  marvellous-smiles/page.tsx
  cost/page.tsx
  about-us/
    page.tsx
    meet-our-orthodontists/page.tsx
    meet-our-team/page.tsx
    our-community/page.tsx
    blog/
      page.tsx                       # listing
      [slug]/page.tsx                # post detail
  contact-us/
    page.tsx
    gordon/page.tsx
    hurstville/page.tsx
  dentist-referrals/page.tsx
  orthodontic-consultation-mandarin/page.tsx
  privacy-policy/page.tsx
  terms-and-conditions/page.tsx
  cookies-policy/page.tsx
  thank-you/page.tsx
```

## Template → route count
| Stage-1 HTML | Reused for # routes |
|--------------|---------------------|
| home | 1 |
| inset (generic) | ~13 (new-patients group, treatments group, about-us top, our-community, marvellous-smiles, mandarin, legal ×3) |
| booking | 3 |
| patient-form | 1 |
| costs | 1 |
| meet-team | 2 |
| blog + blog-details | listing + [slug] |
| contact | 1 |
| location | 2 (gordon, hurstville) |
| dentist-referral | 1 |
| thank-you | 1 |

---

### Content-prep notes
- **Blog** `[slug]` posts — collect actual post URLs from the live blog listing before build (dynamic route).
- **Two clinic locations**: Gordon + Hurstville — addresses, hours, phone, map embeds needed per location.
- **Mandarin landing** (`/orthodontic-consultation-mandarin`) — Chinese-language booking page; decide inset vs booking template.
- Header nav dropdowns already match the 6 top-level groups above (New Patients / Treatments / Marvellous Smiles / Cost / About Us / Contact Us) + Book CTA.
