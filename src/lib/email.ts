import nodemailer from "nodemailer";

export interface EnquiryEmailPayload {
  fullName: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  enquiryType: string;
  projectName?: string | null;
  investmentHorizon?: string | null;
  investmentSize?: string | null;
  message: string;
}

export async function sendEnquiryNotification(payload: EnquiryEmailPayload): Promise<{
  sent: boolean;
  reason?: string;
}> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.ENQUIRY_NOTIFICATION_TO || "inquiries@agk-prestige.com";
  const from = process.env.SMTP_FROM || "AGK Prestige <noreply@agk-prestige.com>";

  if (!host || !user || !pass) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        "[Email Notification] SMTP credentials not configured; skipped sending email for enquiry from:",
        payload.email
      );
    }
    return { sent: false, reason: "SMTP_NOT_CONFIGURED" };
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const textLines = [
    `New AGK Enquiry (${payload.enquiryType})`,
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.subject ? `Subject: ${payload.subject}` : null,
    payload.projectName ? `Project: ${payload.projectName}` : null,
    payload.investmentSize ? `Investment Size: ${payload.investmentSize}` : null,
    payload.investmentHorizon ? `Investment Horizon: ${payload.investmentHorizon}` : null,
    "",
    "Message:",
    payload.message,
  ].filter(Boolean);

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: payload.email,
      subject: `[AGK Enquiry] ${payload.subject || payload.enquiryType} — ${payload.fullName}`,
      text: textLines.join("\n"),
    });
    return { sent: true };
  } catch (error) {
    console.error("[Email Notification] Failed to send email:", error);
    return { sent: false, reason: "SMTP_SEND_ERROR" };
  }
}
