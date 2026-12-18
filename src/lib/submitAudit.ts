export type AuditPackageOption =
  | "Free 2-Gap Teaser Audit ($0)"
  | "Quick Fix Pack ($50)"
  | "Full Implementation ($200)";

export interface AuditSubmissionPayload {
  websiteUrl: string;
  email: string;
  packageOption: AuditPackageOption;
  note?: string;
}

export interface AuditSubmissionResult {
  ok: boolean;
  preview: boolean;
  message: string;
}

export async function submitAudit(
  payload: AuditSubmissionPayload
): Promise<AuditSubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim();

  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 550));
    return {
      ok: true,
      preview: true,
      message:
        "Preview mode — set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local to receive live submissions.",
    };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      websiteUrl: payload.websiteUrl,
      email: payload.email,
      packageOption: payload.packageOption,
      note: payload.note ?? "",
      source: "shortlistai.com",
    }),
  });

  if (!response.ok) {
    let errorDetail = "Unable to submit request. Please try again or email hello@shortlistai.com.";
    try {
      const data = (await response.json()) as { error?: string };
      if (data?.error) {
        errorDetail = data.error;
      }
    } catch {
      // Ignore JSON parse failures on error responses
    }
    throw new Error(errorDetail);
  }

  return {
    ok: true,
    preview: false,
    message:
      "Request received. We'll send your B2A audit details to your inbox within 24–48 hours.",
  };
}
