import nodemailer from "nodemailer";
import {
  isValidEmailAddress,
  sanitizeSingleLine,
  type SanitizedContactEnquiry,
} from "@/lib/contactValidation";

export class MailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigurationError";
  }
}

export class MailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailDeliveryError";
  }
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  fromEmail: string;
  receiverEmail: string;
}

function getSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim() || "";
  const rawPort = process.env.SMTP_PORT?.trim() || "465";
  const port = Number.parseInt(rawPort, 10);
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    secureEnv === "true" ? true : secureEnv === "false" ? false : port === 465;

  const user = process.env.SMTP_USER?.trim() || "";
  const password = process.env.SMTP_PASSWORD ?? "";
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "";
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || "info@centraltowing.net";

  if (
    !host ||
    !Number.isFinite(port) ||
    port < 1 ||
    port > 65535 ||
    !user ||
    !password.trim() ||
    !isValidEmailAddress(fromEmail) ||
    !isValidEmailAddress(receiverEmail)
  ) {
    throw new MailConfigurationError(
      "SMTP mail configuration is incomplete or invalid."
    );
  }

  return {
    host,
    port,
    secure,
    user,
    password,
    fromEmail,
    receiverEmail,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSubmissionTimestamp(date: Date): {
  localCentral: string;
  isoUtc: string;
} {
  const localCentral = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(date);

  return {
    localCentral,
    isoUtc: date.toISOString(),
  };
}

function buildEnquiryEmailContent(
  enquiry: SanitizedContactEnquiry,
  submittedAt: Date
): { subject: string; text: string; html: string } {
  const { localCentral, isoUtc } = formatSubmissionTimestamp(submittedAt);
  const safeVehicle = enquiry.vehicleType || "Not provided";
  const safeMessage = enquiry.additionalMessage || "None provided";

  const subject = sanitizeSingleLine(
    `New Website Enquiry: ${enquiry.serviceRequired} — ${enquiry.fullName}`,
    160
  );

  const text = [
    "CENTRAL TOWING — NEW WEBSITE CONTACT ENQUIRY",
    "============================================",
    `Customer Name:     ${enquiry.fullName}`,
    `Customer Phone:    ${enquiry.phone}`,
    `Customer Email:    ${enquiry.email}`,
    `Requested Service: ${enquiry.serviceRequired}`,
    `Vehicle Type:      ${safeVehicle}`,
    `Pickup Location:   ${enquiry.pickupLocation}`,
    `Submitted At:      ${localCentral} (${isoUtc})`,
    "",
    "Additional Message:",
    safeMessage,
    "",
    "---",
    "Note: Replying to this email will reply directly to the customer.",
  ].join("\n");

  const messageHtml = enquiry.additionalMessage
    ? escapeHtml(enquiry.additionalMessage).replace(/\n/g, "<br />")
    : '<span style="color:#64748b;">None provided</span>';

  const rows: Array<[string, string]> = [
    ["Customer Name", escapeHtml(enquiry.fullName)],
    ["Customer Phone", escapeHtml(enquiry.phone)],
    ["Customer Email", escapeHtml(enquiry.email)],
    ["Requested Service", escapeHtml(enquiry.serviceRequired)],
    ["Vehicle Type", escapeHtml(safeVehicle)],
    ["Pickup Location", escapeHtml(enquiry.pickupLocation)],
    ["Submission Time", escapeHtml(`${localCentral} (${isoUtc})`)],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;width:170px;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">
            ${label}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#17232C;vertical-align:top;">
            ${val}
          </td>
        </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:24px;background-color:#F5F6F7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#17232C;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;margin:0 auto;background-color:#ffffff;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;">
    <tr>
      <td style="background-color:#17232C;padding:22px 24px;border-bottom:4px solid #F26724;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#F26724;">
          Central Towing Service &bull; Website Enquiry
        </div>
        <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;font-weight:700;color:#F5F6F7;">
          ${escapeHtml(enquiry.serviceRequired)}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 24px 8px;">
        <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#334155;">
          A new contact enquiry was submitted via centraltowing.net. Replying directly to this message will reply to the customer's email address.
        </p>
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e2e8f0;border-radius:6px;border-collapse:collapse;">
          ${rowsHtml}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 24px 24px;">
        <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#2767C9;margin-bottom:8px;">
          Additional Message
        </div>
        <div style="padding:14px;background-color:#F5F6F7;border:1px solid #e2e8f0;border-radius:6px;font-size:14px;line-height:1.6;color:#17232C;">
          ${messageHtml}
        </div>
      </td>
    </tr>
    <tr>
      <td style="background-color:#F5F6F7;padding:14px 24px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
        Central Towing &bull; 1136 Kuhn Dr, St. Cloud, MN 56301 &bull; (320) 309-3361
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

export async function sendContactEnquiryEmail(
  enquiry: SanitizedContactEnquiry
): Promise<void> {
  const config = getSmtpConfig();
  const { subject, text, html } = buildEnquiryEmailContent(
    enquiry,
    new Date()
  );

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.password,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  try {
    await transporter.sendMail({
      from: {
        name: "Central Towing Website",
        address: config.fromEmail,
      },
      to: config.receiverEmail,
      replyTo: {
        name: sanitizeSingleLine(enquiry.fullName, 80),
        address: enquiry.email,
      },
      subject,
      text,
      html,
    });
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code?: unknown }).code ?? "SMTP_ERROR")
        : "SMTP_ERROR";
    console.error(`[contact-mailer] Email delivery failed (${code})`);
    throw new MailDeliveryError("Unable to deliver email through SMTP.");
  }
}
