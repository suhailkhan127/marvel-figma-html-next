/**
 * PRM form submission helper.
 *
 * Two modes (see .env.example):
 *   PROXIED (default — NEXT_PUBLIC_PRM_PROXY_BASE set, e.g. "/api/prm"): forms POST
 *     same-origin to /api/prm/* route handlers which inject the TDS-API-KEY
 *     server-side. NO key ships to the browser.
 *   DIRECT (fallback — NEXT_PUBLIC_PRM_PROXY_BASE unset): posts straight to
 *     prm.tio.work with the NEXT_PUBLIC_TDS_API_KEY header (key is public).
 *
 * Honeypot fields ("oo_hp_a", "oo_hp_b") short-circuit submission silently.
 */

export interface SubmitResult {
  success: boolean;
  error?: string;
}

export interface UploadResult {
  success: boolean;
  url?: string;
  name?: string;
  error?: string;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const PROXY_BASE = (process.env.NEXT_PUBLIC_PRM_PROXY_BASE || "").replace(
  /\/+$/,
  "",
);
const PROXIED = PROXY_BASE.length > 0;

function resolveConfig():
  | { submitUrl: string; uploadUrl: string; keyHeader: Record<string, string> }
  | null {
  if (PROXIED) {
    return {
      submitUrl: `${PROXY_BASE}/xcms-to-prm-v4-tds`,
      uploadUrl: `${PROXY_BASE}/v2/upload-file`,
      keyHeader: {},
    };
  }
  const endpoint = process.env.NEXT_PUBLIC_PRM_ENDPOINT;
  const apiKey = process.env.NEXT_PUBLIC_TDS_API_KEY;
  if (!endpoint || !apiKey) return null;
  return {
    submitUrl: endpoint,
    uploadUrl: endpoint.replace("/api/xcms-to-prm-v4-tds", "") + "/api/v2/upload-file",
    keyHeader: { "TDS-API-KEY": apiKey },
  };
}

export async function uploadFile(file: File): Promise<UploadResult> {
  const cfg = resolveConfig();
  const accountId = process.env.NEXT_PUBLIC_PRM_ACCOUNT_ID;

  if (!cfg || !accountId) {
    return { success: false, error: "Upload configuration missing" };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { success: false, error: `${file.name} exceeds 10MB limit` };
  }

  const fd = new FormData();
  fd.append("file", file);
  fd.append("accountid", accountId);

  try {
    const response = await fetch(cfg.uploadUrl, {
      method: "POST",
      headers: cfg.keyHeader,
      body: fd,
    });
    if (!response.ok) {
      return { success: false, error: `Upload failed (${response.status})` };
    }
    const data = (await response.json()) as {
      success?: boolean;
      url?: string;
      name?: string;
    };
    if (data && data.success && data.url) {
      return { success: true, url: data.url, name: data.name ?? file.name };
    }
    return { success: false, error: "Upload rejected by server" };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error ? `Upload error: ${err.message}` : "Upload error",
    };
  }
}

const HONEYPOT_FIELDS = ["oo_hp_a", "oo_hp_b"];

export async function submitPrmForm(
  form: HTMLFormElement,
): Promise<SubmitResult> {
  const cfg = resolveConfig();

  if (!cfg) {
    return { success: true };
  }

  for (const name of HONEYPOT_FIELDS) {
    const field = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
    if (field && field.value) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          `[formSubmit] honeypot "${name}" tripped (value: ${JSON.stringify(field.value)}). Skipping PRM.`,
        );
      }
      return { success: true };
    }
  }

  const formData = new FormData(form);
  const params = new URLSearchParams();
  formData.forEach((value, key) => {
    if (!HONEYPOT_FIELDS.includes(key)) {
      params.append(key, value.toString());
    }
  });

  try {
    const response = await fetch(cfg.submitUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        ...cfg.keyHeader,
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      return {
        success: false,
        error: `PRM ${response.status}${text ? `: ${text.slice(0, 200)}` : ""}`,
      };
    }

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error
          ? `Network error: ${err.message}`
          : "Network error",
    };
  }
}
