"use client";

/*
 * New-patient medical history form (Marvel .rform design). The patient is the PRM
 * lead (firstname/lastname/email/phone); every medical/dental answer rides in the
 * note via prm-note. DOB and the "how did you hear" checkboxes are combined into
 * scalar hidden fields on submit (never array names). gdpr routing →
 * reception@marvelorthodontics.com.au. PRM key via NEXT_PUBLIC_PRM_PATIENT_KEY.
 *
 * NOTE: the live site also renders this as a PDF (html-to-pdf). That artifact is a
 * deploy-time follow-up — this wiring captures the full record in the CRM note.
 */

import { useCallback } from "react";
import { Honeypot, AttributionFields, PRM_ACCOUNT_ID, GDPR_LOCAL_PART, GDPR_DOMAIN, usePrmSubmit } from "./prmShared";

const PRM_KEY = process.env.NEXT_PUBLIC_PRM_PATIENT_KEY || "";
const THANKS = "/thank-you";
const EMAIL_SUBJECT = "New Patient Medical History Form";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const YEARS = Array.from({ length: 2026 - 1920 + 1 }, (_, i) => 2026 - i);

export default function PatientForm() {
  const beforeSubmit = useCallback((form: HTMLFormElement) => {
    const val = (n: string) => (form.elements.namedItem(n) as HTMLSelectElement | null)?.value || "";
    const dob = form.elements.namedItem("patient_dob") as HTMLInputElement | null;
    const d = val("dob_day"), m = val("dob_month"), y = val("dob_year");
    if (dob) dob.value = d && m && y ? `${d} ${m} ${y}` : "";
    const hear = [...form.querySelectorAll<HTMLInputElement>('input[name="hear"]:checked')].map((c) => c.value).join(", ");
    const hearHidden = form.elements.namedItem("referral_source") as HTMLInputElement | null;
    if (hearHidden) hearHidden.value = hear;
  }, []);

  const { handleSubmit, submitting, error } = usePrmSubmit(THANKS, beforeSubmit);

  return (
    <form className="ajax_form" onSubmit={handleSubmit} noValidate>
      <div className="rform__group">
        <div className="rform__legend">Patient Details</div>
        <div className="rform__grid">
          <input type="text" name="firstname" placeholder="Given Name*" required />
          <input type="text" name="lastname" placeholder="Surname" />
          <div>
            <p style={{ marginBottom: "12px", color: "#6E6E6E" }}>Date of Birth</p>
            <div className="rform__dob">
              <select name="dob_day" defaultValue=""><option value="">Day</option>{DAYS.map((d) => <option key={d} value={d}>{d}</option>)}</select>
              <select name="dob_month" defaultValue=""><option value="">Month</option>{MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}</select>
              <select name="dob_year" defaultValue=""><option value="">Year</option>{YEARS.map((y) => <option key={y} value={y}>{y}</option>)}</select>
            </div>
          </div>
          <input type="tel" name="phone" placeholder="Mobile" inputMode="tel" style={{ alignSelf: "end" }} pattern="[0-9()+\-\s]{7,}" />
          <input type="text" name="address" className="rform__full" placeholder="Address" />
          <input type="text" name="postcode" placeholder="Postcode" />
          <input type="email" name="email" placeholder="E-Mail" inputMode="email" required />
          <input type="text" name="occupation" placeholder="Occupation" />
          <input type="text" name="general_dentist" placeholder="General Dentist" />
          <input type="text" name="dental_practice" className="rform__full" placeholder="General Dental Practice" />
        </div>
      </div>

      <div className="rform__group">
        <div className="rform__legend">Dental History</div>
        <div className="rform__grid">
          <div className="rform__q">
            <p>Have you previously worn orthodontic appliances or had orthodontic treatment?</p>
            <div className="rform__radios"><label className="opt"><input type="radio" name="worn_appliances" defaultValue="Yes" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="worn_appliances" defaultValue="No" /><span>No</span></label></div>
          </div>
          <div className="rform__q">
            <p>Have you ever had an accident involving teeth or jaw?*</p>
            <div className="rform__radios"><label className="opt"><input type="radio" name="teeth_accident" defaultValue="Yes" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="teeth_accident" defaultValue="No" /><span>No</span></label></div>
          </div>
          <input type="text" name="worn_appliances_details" placeholder="If yes, please give details" />
          <input type="text" name="teeth_accident_details" placeholder="If yes, please give details" />
          <div className="rform__q">
            <p>Is there a possibility that you could be pregnant?*</p>
            <div className="rform__radios"><label className="opt"><input type="radio" name="pregnant" defaultValue="Yes" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="pregnant" defaultValue="No" /><span>No</span></label></div>
          </div>
          <div className="rform__q">
            <p>I certify that the above medical history is accurate at this time. If there are future changes, I will inform the practice.</p>
            <div className="rform__radios"><label className="opt"><input type="radio" name="certify_accurate" defaultValue="Yes" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="certify_accurate" defaultValue="No" /><span>No</span></label></div>
          </div>
        </div>
      </div>

      <div className="rform__group">
        <div className="rform__legend">Practice Related</div>
        <p style={{ color: "#6E6E6E", marginBottom: "14px" }}>How did you hear about us?*</p>
        <div className="rform__checks">
          <label className="opt"><input type="checkbox" name="hear" defaultValue="Dentist" /><span>Dentist</span></label>
          <label className="opt"><input type="checkbox" name="hear" defaultValue="Google" /><span>Google</span></label>
          <label className="opt"><input type="checkbox" name="hear" defaultValue="Family/friends" /><span>Family/friends</span></label>
          <label className="opt"><input type="checkbox" name="hear" defaultValue="Facebook" /><span>Facebook</span></label>
          <label className="opt"><input type="checkbox" name="hear" defaultValue="Social Media" /><span>Social Media</span></label>
          <label className="opt"><input type="checkbox" name="hear" defaultValue="Ads" /><span>Ads</span></label>
          <label className="opt"><input type="checkbox" name="hear" defaultValue="Others" /><span>Others</span></label>
        </div>
        <div className="rform__grid" style={{ marginBottom: "26px" }}>
          <input type="text" name="hear_details" className="rform__full" placeholder="If yes, please give details" />
        </div>
        <div className="rform__grid">
          <div className="rform__q">
            <p>Have any of your family members had treatment with us?</p>
            <div className="rform__radios"><label className="opt"><input type="radio" name="family_treated" defaultValue="Yes" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="family_treated" defaultValue="No" /><span>No</span></label></div>
          </div>
          <div className="rform__q">
            <p>Do you have Private Health Insurance?</p>
            <div className="rform__radios"><label className="opt"><input type="radio" name="health_insurance" defaultValue="Yes" defaultChecked /><span>Yes</span></label><label className="opt"><input type="radio" name="health_insurance" defaultValue="No" /><span>No</span></label></div>
          </div>
          <input type="text" name="guardian_name" placeholder="Parent/guardian name if under 18 years of age" />
          <input type="text" name="health_insurance_details" placeholder="If yes, please give details" />
        </div>
      </div>

      <Honeypot />
      <input type="hidden" name="accountid" defaultValue={PRM_ACCOUNT_ID} />
      <input type="hidden" name="key" defaultValue={PRM_KEY} />
      <input type="hidden" name="prm-note" value="prm-note" />
      <input type="hidden" name="thanks" defaultValue={THANKS} />
      <input type="hidden" name="page_name" defaultValue="new-patients/patient-form" />
      <input type="hidden" name="patient_dob" defaultValue="" />
      <input type="hidden" name="referral_source" defaultValue="" />
      <input type="hidden" name="gdpr" value="gdpr" />
      <input type="hidden" name="email_subject" value={EMAIL_SUBJECT} />
      <input type="hidden" name="gdpr_email_subject" value={`${EMAIL_SUBJECT} (GDPR)`} />
      <input type="hidden" name="local_part[0]" value={GDPR_LOCAL_PART} />
      <input type="hidden" name="domain[0]" value={GDPR_DOMAIN} />
      <AttributionFields />

      <div className="rform__submit">
        {error && <p role="alert" className="form-error">{error}</p>}
        <button type="submit" className="btn btn-outline" disabled={submitting}>{submitting ? "Sending…" : "Submit"}</button>
        <p className="rform__note">For further information about how we use your data, please see our <a href="/privacy-policy">privacy policy</a>.</p>
      </div>
    </form>
  );
}
