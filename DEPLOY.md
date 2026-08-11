# Deploy — Marvel Orthodontics (Next.js on Vercel)

Production build is green (`npm run build`). App Router builds natively on Vercel;
`/api/prm/*` become serverless functions. No `vercel.json` needed.

## 1. Import the repo
- Vercel → **Add New → Project** → import `suhailkhan127/marvel-figma-html-next`.
- Framework preset: **Next.js** (auto-detected). Build command `next build`, output default.

## 2. Environment variables (Vercel → Settings → Environment Variables)
Set for **Production** (and Preview). `NEXT_PUBLIC_*` are inlined at build time, so
they must be present in Vercel's build env (a `.env` is NOT committed — secrets stay
in Vercel).

| Variable | Scope | Value | Required |
|---|---|---|---|
| `NEXT_PUBLIC_PRM_PROXY_BASE` | public | `/api/prm` | **Yes** — without it forms silently no-op |
| `TDS_API_KEY` | **server only** | PRM scoped submission key | **Yes** — proxy 500s if unset |
| `NEXT_PUBLIC_PRM_ACCOUNT_ID` | public | Marvel's numeric PRM account id | **Yes** — leads + uploads |
| `NEXT_PUBLIC_PRM_CONSULT_KEY` | public | consultation/booking form PRM key | for booking + inset-CTA forms |
| `NEXT_PUBLIC_PRM_DENTIST_KEY` | public | dentist-referral form PRM key | for /dentist-referrals |
| `NEXT_PUBLIC_PRM_PATIENT_KEY` | public | patient medical-form PRM key | for /new-patients/patient-form |
| `PRM_PROXY_ALLOWED_ORIGINS` | server | (optional) extra Origin allowlist | usually not needed (same-origin) |

> All PRM values come from TIO/PRM for the Marvel account. **Never** set
> `NEXT_PUBLIC_TDS_API_KEY` in proxied mode (it would ship in the browser bundle).

## 3. Deploy
- Click **Deploy** → get the `*.vercel.app` URL.
- Add the real domain later (Vercel → Domains) and update `metadataBase` /
  `sitemap.ts` `BASE` if the canonical host differs from `www.marvelorthodontics.com.au`.

## 4. Post-deploy verification
- Load the site; click through nav, check images + mobile menu.
- **Test each form on the Vercel URL** (not localhost): fill + submit → should
  redirect to `/thank-you` and the lead should appear in PRM/AllClients CRM.
  A 200 + redirect is not proof — confirm the CRM record.
- Forms won't submit until the PRM keys above are set.

## Known follow-ups (not blockers)
- Patient medical form currently records into the CRM note; the live-style **PDF
  artifact** (html-to-pdf) is not wired.
- Blog `[slug]` pages have real titles + neutral bodies (per-post bodies not fetched).
- Some inner pages carry reused Figma design sections (Smiles/Team/Follow bands) not
  present on the live inner pages — kept by design.
