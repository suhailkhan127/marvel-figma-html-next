"use client";

/*
 * Dentist referral form (Marvel .rform design). The referred PATIENT is the PRM
 * lead (firstname/lastname/email/phone); the referring dentist, practice, DOB,
 * guardian and reason ride in the note (prm-note). Files upload through the
 * same-origin proxy (uploadFile) and post as SCALAR referral_photo_1..N fields
 * (never an array name — PRM's note builder 500s on name="...[]").
 * gdpr routing → reception@marvelorthodontics.com.au; dentist_form="1".
 * PRM key via NEXT_PUBLIC_PRM_DENTIST_KEY (deploy-time).
 */

import { useState, useCallback } from "react";
import {
  Honeypot,
  AttributionFields,
  PRM_ACCOUNT_ID,
  GDPR_LOCAL_PART,
  GDPR_DOMAIN,
  usePrmSubmit,
} from "./prmShared";
import { uploadFile } from "@/app/lib/formSubmit";

const PRM_KEY = process.env.NEXT_PUBLIC_PRM_DENTIST_KEY || "";
const THANKS = "/thank-you";
const EMAIL_SUBJECT = "New Dentist Referral Received";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const YEARS = Array.from({ length: 2026 - 1920 + 1 }, (_, i) => 2026 - i);

type Upload = { name: string; url?: string; error?: string; uploading: boolean };

export default function DentistReferralForm() {
  const [uploads, setUploads] = useState<Upload[]>([]);

  const beforeSubmit = useCallback((form: HTMLFormElement) => {
    const d = (form.elements.namedItem("dob_day") as HTMLSelectElement)?.value;
    const m = (form.elements.namedItem("dob_month") as HTMLSelectElement)?.value;
    const y = (form.elements.namedItem("dob_year") as HTMLSelectElement)?.value;
    const hidden = form.elements.namedItem("patient_dob") as HTMLInputElement | null;
    if (hidden) hidden.value = d && m && y ? `${d} ${m} ${y}` : "";
  }, []);

  const { handleSubmit, submitting, error } = usePrmSubmit(THANKS, beforeSubmit);

  const anyUploading = uploads.some((u) => u.uploading);
  const uploaded = uploads.filter((u) => u.url);

  const onFiles = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const picked = Array.from(files);
    setUploads((prev) => [...prev, ...picked.map((f) => ({ name: f.name, uploading: true }))]);
    for (const file of picked) {
      const res = await uploadFile(file);
      setUploads((prev) =>
        prev.map((u) =>
          u.name === file.name && u.uploading
            ? { name: file.name, uploading: false, url: res.success ? res.url : undefined, error: res.success ? undefined : res.error }
            : u,
        ),
      );
    }
  }, []);

  return (
    <form className="ajax_form" onSubmit={handleSubmit} noValidate>
      <div className="rform__group">
        <div className="rform__legend">Dentist&apos;s Details</div>
        <div className="rform__grid">
          <input type="text" name="dentist_name" placeholder="Dentist Name*" required />
          <input type="email" name="dentist_email" placeholder="Dentist Email*" inputMode="email" required />
          <input type="tel" name="dentist_phone" placeholder="Dentist Phone*" inputMode="tel" required pattern="[0-9()+\-\s]{7,}" />
          <input type="text" name="practice_name" placeholder="Practice Name" />
          <input type="text" name="practice_address" className="rform__full" placeholder="Practice Address*" required />
        </div>
      </div>

      <div className="rform__group">
        <div className="rform__legend">Patient Details</div>
        <div className="rform__grid">
          <input type="text" name="firstname" placeholder="Patient First Name*" required />
          <input type="text" name="lastname" placeholder="Patient Last Name*" required />
          <input type="tel" name="phone" placeholder="Patient Phone*" inputMode="tel" required pattern="[0-9()+\-\s]{7,}" />
          <input type="email" name="email" placeholder="Patient Email*" inputMode="email" required />
          <div>
            <p className="rform__q" style={{ marginBottom: "12px", color: "#6E6E6E" }}>Date of Birth</p>
            <div className="rform__dob">
              <select name="dob_day" defaultValue=""><option value="">Day</option>{DAYS.map((d) => <option key={d} value={d}>{d}</option>)}</select>
              <select name="dob_month" defaultValue=""><option value="">Month</option>{MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}</select>
              <select name="dob_year" defaultValue=""><option value="">Year</option>{YEARS.map((y) => <option key={y} value={y}>{y}</option>)}</select>
            </div>
          </div>
          <input type="text" name="guardian_name" placeholder="Parent or Guardian Name" style={{ alignSelf: "end" }} />
          <input type="text" name="reason_for_referral" className="rform__full" placeholder="Reason for Referral" />
        </div>
      </div>

      <p className="rform__filenote">Attach your patient X-rays, images, and reference material files here</p>
      <label className="rform__file">
        <input type="file" multiple hidden onChange={(e) => onFiles(e.target.files)} accept="image/*,.pdf" />
        <span>Drop files here or,</span>
        <span className="btn btn-outline">Select Files</span>
      </label>
      {uploads.length > 0 && (
        <ul className="rform__filelist">
          {uploads.map((u, i) => (
            <li key={`${u.name}-${i}`}>
              {u.name}{" "}
              {u.uploading ? <em>uploading…</em> : u.url ? <span aria-hidden="true">✓</span> : <span className="form-error">{u.error || "failed"}</span>}
            </li>
          ))}
        </ul>
      )}

      <Honeypot />
      <input type="hidden" name="accountid" defaultValue={PRM_ACCOUNT_ID} />
      <input type="hidden" name="key" defaultValue={PRM_KEY} />
      <input type="hidden" name="prm-note" value="prm-note" />
      <input type="hidden" name="thanks" defaultValue={THANKS} />
      <input type="hidden" name="page_name" defaultValue="dentist-referrals" />
      <input type="hidden" name="dentist_form" value="1" />
      <input type="hidden" name="patient_dob" defaultValue="" />
      <input type="hidden" name="gdpr" value="gdpr" />
      <input type="hidden" name="email_subject" value={EMAIL_SUBJECT} />
      <input type="hidden" name="gdpr_email_subject" value={`${EMAIL_SUBJECT} (GDPR)`} />
      <input type="hidden" name="local_part[0]" value={GDPR_LOCAL_PART} />
      <input type="hidden" name="domain[0]" value={GDPR_DOMAIN} />
      {uploaded.map((u, i) => (
        <input key={u.url} type="hidden" name={`referral_photo_${i + 1}`} value={u.url} />
      ))}
      <AttributionFields />

      <div className="rform__submit">
        {error && <p role="alert" className="form-error">{error}</p>}
        <button type="submit" className="btn btn-outline" disabled={submitting || anyUploading}>
          {submitting ? "Sending…" : anyUploading ? "Uploading files…" : "Submit"}
        </button>
        <p className="rform__note">For further information about how we use your data, please see our <a href="/privacy-policy">privacy policy</a>.</p>
      </div>
    </form>
  );
}
