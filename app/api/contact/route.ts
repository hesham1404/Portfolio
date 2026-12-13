import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/schema";
import { profileData } from "@/data/profile";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailContent(
  name: string,
  email: string,
  subject: string,
  message: string
): { text: string; html: string } {
  const text = [
    "Hi Mohamed Sali Hesham,",
    "",
    "You have received a new message from your portfolio contact form:",
    "",
    message,
    "",
    "---",
    `From: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
  ].join("\n");

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111827; font-size: 15px; line-height: 1.65; max-width: 600px;">
      <p style="margin: 0 0 14px;">Hi Mohamed Sali Hesham,</p>
      <p style="margin: 0 0 16px; color: #374151;">You have received a new message from your portfolio contact form:</p>
      <div style="margin: 0 0 20px; padding: 14px 16px; background-color: #f9fafb; border-left: 3px solid #4f46e5; color: #1f2937;">
        ${safeMessage}
      </div>
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
      <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #4b5563;">
        <strong>From:</strong> ${safeName}<br />
        <strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #2563eb; text-decoration: none;">${safeEmail}</a><br />
        <strong>Subject:</strong> ${safeSubject}
      </p>
    </div>
  `.trim();

  return { text, html };
}

export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Malformed request payload." },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Invalid form input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot triggered — silently accept without dispatching email
  if (website && website.length > 0) {
    return NextResponse.json(
      { message: "Thanks for reaching out!" },
      { status: 200 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profileData.email;
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  const { text, html } = buildEmailContent(name, email, subject, message);

  // Prefer SMTP when configured in .env.local
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const port = Number.isFinite(smtpPort) ? smtpPort : 587;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() ||
        `Portfolio Contact <${smtpUser}>`;

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: `${name} <${email}>`,
        subject: `[Portfolio] ${subject}`,
        text,
        html,
      });

      return NextResponse.json(
        {
          message:
            "Message delivered! I will review it and get back to you shortly.",
        },
        { status: 200 }
      );
    } catch (err) {
      console.error("[contact] SMTP delivery error:", err);
      return NextResponse.json(
        {
          error:
            "Failed to deliver email via SMTP. Please try again or reach out directly.",
        },
        { status: 502 }
      );
    }
  }

  // Fallback to Resend if configured
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() ||
        "Portfolio Contact <onboarding@resend.dev>";

      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text,
        html,
      });

      if (error) {
        return NextResponse.json(
          { error: "Failed to deliver email. Please try again shortly." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          message:
            "Message delivered! I will review it and get back to you shortly.",
        },
        { status: 200 }
      );
    } catch (err) {
      console.error("[contact] Resend delivery error:", err);
      return NextResponse.json(
        { error: "Failed to deliver email. Please try again shortly." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      error:
        "Email service is not configured. Please reach out directly via WhatsApp or salihesham04@gmail.com.",
    },
    { status: 503 }
  );
}
