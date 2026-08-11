"use client";

/*
 * Consultation / booking form. Two visual variants share the same PRM wiring:
 *   - "bform" — the book-a-consultation hero form (stacked inputs)
 *   - "rform" — the sbs_form CTA form embedded on inner pages (rform__grid)
 * NEXT_PUBLIC_PRM_CONSULT_KEY (the form's PRM key) is set at deploy time.
 */

import { Honeypot, AttributionFields, PRM_ACCOUNT_ID, usePrmSubmit } from "./prmShared";

const PRM_KEY = process.env.NEXT_PUBLIC_PRM_CONSULT_KEY || "";

const phoneSanitize = (e: React.FormEvent<HTMLInputElement>) => {
  e.currentTarget.value = e.currentTarget.value.replace(/[^0-9()+\-\s]/g, "");
};

export default function ConsultationForm({
  variant = "bform",
  pageName = "book-a-consultation",
  thanks = "/thank-you",
  submitLabel = "Book a Consultation",
}: {
  variant?: "bform" | "rform";
  pageName?: string;
  thanks?: string;
  submitLabel?: string;
}) {
  const { handleSubmit, submitting, error } = usePrmSubmit(thanks);

  const hidden = (
    <>
      <Honeypot />
      <input type="hidden" name="accountid" defaultValue={PRM_ACCOUNT_ID} />
      <input type="hidden" name="key" defaultValue={PRM_KEY} />
      <input type="hidden" name="thanks" defaultValue={thanks} />
      <input type="hidden" name="page_name" defaultValue={pageName} />
      <AttributionFields />
    </>
  );

  if (variant === "rform") {
    return (
      <form className="ajax_form rform" onSubmit={handleSubmit} noValidate>
        <div className="rform__grid">
          <input type="text" name="firstname" className="rform__full" placeholder="First Name" autoComplete="given-name" required />
          <input type="text" name="lastname" className="rform__full" placeholder="Last Name" autoComplete="family-name" required />
          <input type="email" name="email" className="rform__full" placeholder="E-mail" autoComplete="email" inputMode="email" required />
          <input type="tel" name="phone" className="phone rform__full" placeholder="Phone Number" autoComplete="tel" inputMode="tel" required pattern="[0-9()+\-\s]{7,}" onInput={phoneSanitize} />
          <div className="rform__q rform__full">
            <p>Preferred Location</p>
            <div className="rform__radios">
              <label className="opt"><input type="radio" name="location" defaultValue="Gordon" defaultChecked /><span>Gordon</span></label>
              <label className="opt"><input type="radio" name="location" defaultValue="Hurstville" /><span>Hurstville</span></label>
            </div>
          </div>
        </div>
        {hidden}
        {error && <p role="alert" className="form-error">{error}</p>}
        <button type="submit" className="btn btn-two" disabled={submitting}>{submitting ? "Sending…" : submitLabel}</button>
        <p className="privacy">For further information about how we use your data, please see our <a href="/privacy-policy">privacy policy</a>.</p>
      </form>
    );
  }

  return (
    <form className="bform ajax_form" onSubmit={handleSubmit} noValidate>
      <input type="text" name="firstname" placeholder="First Name" autoComplete="given-name" required />
      <input type="text" name="lastname" placeholder="Last Name" autoComplete="family-name" required />
      <input type="email" name="email" placeholder="E-Mail" autoComplete="email" inputMode="email" required />
      <input type="tel" name="phone" placeholder="Phone Number" autoComplete="tel" inputMode="tel" required pattern="[0-9()+\-\s]{7,}" onInput={phoneSanitize} />
      <div className="bform__loc">
        <span className="bform__label">Preferred Location</span>
        <div className="bform__radios">
          <label className="bradio"><input type="radio" name="location" defaultValue="Gordon" defaultChecked /><span>Gordon</span></label>
          <label className="bradio"><input type="radio" name="location" defaultValue="Hurstville" /><span>Hurstville</span></label>
        </div>
      </div>
      {hidden}
      {error && <p role="alert" className="form-error">{error}</p>}
      <button type="submit" className="btn btn-grad" disabled={submitting}>{submitting ? "Sending…" : submitLabel}</button>
      <p className="bform__note">For further information about how we use your data, please see our <a href="/privacy-policy">privacy policy</a>.</p>
    </form>
  );
}
