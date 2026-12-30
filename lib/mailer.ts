import siteData from "@/data/site.json";

export type Inquiry = {
  name: string;
  email: string;
  number: string;
  state: string;
  services: string;
};

type MailConfig = {
  apiKey: string;
  fromName: string;
  fromEmail: string;
  to: string;
};

export class MailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigError";
  }
}

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

function parseSender(raw: string): { name: string; email: string } {
  const match = raw.match(/^\s*(.*?)\s*<([^<>]+)>\s*$/);
  if (match) {
    return {
      name: match[1] || siteData.identity.siteName,
      email: match[2].trim(),
    };
  }
  return { name: siteData.identity.siteName, email: raw.trim() };
}

function readMailConfig(): MailConfig {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const rawFrom = process.env.MAIL_FROM?.trim() || siteData.identity.email;
  const to = process.env.MAIL_TO?.trim() || siteData.identity.email;

  if (!apiKey) {
    throw new MailConfigError(
      "BREVO_API_KEY is missing. Set it in .env.local or as a Worker secret.",
    );
  }
  if (!rawFrom) {
    throw new MailConfigError("MAIL_FROM is missing.");
  }
  if (!to) {
    throw new MailConfigError("MAIL_TO is missing.");
  }

  const sender = parseSender(rawFrom);

  return {
    apiKey,
    fromName: sender.name,
    fromEmail: sender.email,
    to,
  };
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

function buildMessage(inquiry: Inquiry) {
  const rows: Array<[string, string]> = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Phone", inquiry.number],
    ["State", inquiry.state],
    ["Service", inquiry.services],
  ];

  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const subject = `New enquiry: ${inquiry.services} — ${inquiry.name}`;

  const text = [
    "New enquiry from the WebSetu website",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `Received: ${submittedAt} IST`,
    "",
    "Reply to this email to contact the customer directly.",
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#FFF9F3;font-family:Arial,Helvetica,sans-serif;color:#241A12;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #EADCCF;border-radius:16px;overflow:hidden;">
      <div style="background:#241A12;padding:24px 28px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#FFB067;font-weight:700;">WebSetu Website</p>
        <h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;">New enquiry received</h1>
      </div>
      <div style="padding:8px 28px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${rows
            .map(
              ([label, value]) => `<tr>
            <td style="padding:14px 0;border-bottom:1px solid #F5EDE4;font-size:12px;font-weight:700;color:#8A7565;width:110px;vertical-align:top;">${escapeHtml(label)}</td>
            <td style="padding:14px 0;border-bottom:1px solid #F5EDE4;font-size:14px;line-height:1.5;color:#241A12;">${escapeHtml(value)}</td>
          </tr>`,
            )
            .join("\n          ")}
        </table>
        <p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#8A7565;">
          Received on ${escapeHtml(submittedAt)} IST. Reply to this email to contact the customer directly.
        </p>
      </div>
    </div>
  </body>
</html>`;

  return { subject, text, html };
}

export async function sendInquiryEmail(inquiry: Inquiry) {
  const config = readMailConfig();
  const { subject, text, html } = buildMessage(inquiry);

  const response = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": config.apiKey,
    },
    body: JSON.stringify({
      sender: { name: config.fromName, email: config.fromEmail },
      to: [{ email: config.to }],
      replyTo: { email: inquiry.email, name: inquiry.name },
      subject,
      textContent: text,
      htmlContent: html,
    }),
    signal: AbortSignal.timeout(15_000),
  });

  const payload = (await response.json().catch(() => null)) as
    | { messageId?: string; message?: string; code?: string }
    | null;

  if (!response.ok) {
    const detail =
      payload?.message || `Brevo API responded with status ${response.status}`;
    throw new Error(`Brevo send failed: ${detail}`);
  }

  return {
    messageId: payload?.messageId ?? "",
    accepted: [config.to],
  };
}
