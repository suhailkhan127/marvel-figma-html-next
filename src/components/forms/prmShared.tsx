"use client";

/*
 * Shared bits for the Marvel Orthodontics PRM forms.
 *
 * All forms POST same-origin to /api/prm/* via submitPrmForm() (proxied mode —
 * the TDS key stays server-side). Validation: HTML5 validity + the `.was-validated`
 * class that reveals `.invalid-feedback` messages.
 */

import { useState, useCallback, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { submitPrmForm } from "@/app/lib/formSubmit";

// Numeric PRM account id — set NEXT_PUBLIC_PRM_ACCOUNT_ID at deploy time (Marvel's).
export const PRM_ACCOUNT_ID = process.env.NEXT_PUBLIC_PRM_ACCOUNT_ID || "";

// GDPR routing recipient (PRM's GDPR path emails local_part[0]@domain[0]).
export const GDPR_LOCAL_PART = "reception";
export const GDPR_DOMAIN = "marvelorthodontics.com.au";

/** Off-screen honeypots — submitPrmForm() short-circuits to fake-success if filled. */
export function Honeypot() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-9999px", height: 0, width: 0, overflow: "hidden" }}
    >
      <input type="text" name="oo_hp_a" tabIndex={-1} autoComplete="off" defaultValue="" />
      <input type="text" name="oo_hp_b" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}

/** UTM/attribution slots — populated by /js/prm-attribution.js on submit (auto-created if absent). */
export function AttributionFields() {
  return (
    <>
      <input type="hidden" name="custom14" defaultValue="" id="fPages" />
      <input type="hidden" name="custom15" defaultValue="" id="fContent" />
      <input type="hidden" name="custom16" defaultValue="" id="fSource" />
      <input type="hidden" name="custom17" defaultValue="" id="fMedium" />
      <input type="hidden" name="custom18" defaultValue="" id="fTerm" />
      <input type="hidden" name="custom19" defaultValue="" id="fCampaign" />
      <input type="hidden" name="custom20" defaultValue="" id="fClientId" />
    </>
  );
}

/**
 * Shared submit handler: HTML5 validate, then submitPrmForm() and redirect to the
 * thank-you page on success. `beforeSubmit` lets a form stamp extra hidden values first.
 */
export function usePrmSubmit(
  thanksUrl: string,
  beforeSubmit?: (form: HTMLFormElement) => boolean | void,
) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        const firstInvalid = form.querySelector<HTMLElement>(":invalid");
        firstInvalid?.focus();
        return;
      }
      if (beforeSubmit && beforeSubmit(form) === false) return;
      setError(null);
      setSubmitting(true);
      const result = await submitPrmForm(form);
      if (result.success) {
        router.push(thanksUrl);
        return;
      }
      setError(
        result.error ??
          "Something went wrong. Please try again, or call us on (02) 9122 1900.",
      );
      setSubmitting(false);
    },
    [router, thanksUrl, beforeSubmit],
  );

  return { handleSubmit, submitting, error };
}
