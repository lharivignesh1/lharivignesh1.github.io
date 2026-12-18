import nodemailer from "nodemailer";
import { z } from "zod";
import { profile } from "@/data/portfolio";

const MAX_BODY_BYTES = 10 * 1024;
const TEN_MIN_MS = 10 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const LIMIT_10_MIN = 3;
const LIMIT_DAY = 10;

const ipHits = new Map<string, number[]>();

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80, "Name is too long."),
  email: z.string().trim().email("Please provide a valid email address.").max(120),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters.").max(120, "Subject is too long."),
  mobile: z
    .string()
    .trim()
    .refine((val) => val === "" || (val.length >= 8 && val.length <= 18), {
      message: "Mobile number must be 8–18 characters.",
    })
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message is too long."),
  company: z.string().optional().default(""),
});

function cleanEnv(val: string | undefined): string {
  return val?.trim() || "";
}

function stripLineBreaks(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    return (
      host === "www.lharivignesh1.cv" ||
      host === "lharivignesh1.cv" ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith(".vercel.app") ||
      host.endsWith(".netlify.app")
    );
  } catch {
    return false;
  }
}

function corsHeaders(request: Request): HeadersInit {
  const origin = request.headers.get("origin");
  const allowOrigin = origin && isAllowedOrigin(origin) ? origin : "https://www.lharivignesh1.cv";
  return {
    "access-control-allow-origin": allowOrigin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type",
    "vary": "Origin",
  };
}

function jsonResponse(request: Request, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...corsHeaders(request),
    },
  });
}

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (ipHits.get(ip) ?? []).filter((ts) => now - ts < DAY_MS);
  const recent10Min = prev.filter((ts) => now - ts < TEN_MIN_MS);
  if (recent10Min.length >= LIMIT_10_MIN || prev.length >= LIMIT_DAY) {
    ipHits.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  return true;
}

export function contactPreflight(request: Request): Response {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export function handleContactHealth(request: Request): Response {
  const resend = Boolean(cleanEnv(process.env.RESEND_API_KEY));
  const gmail = Boolean(
    cleanEnv(process.env.GMAIL_USER) && cleanEnv(process.env.GMAIL_APP_PASSWORD),
  );
  const web3forms = Boolean(cleanEnv(process.env.WEB3FORMS_ACCESS_KEY));

  const configured = [
    ...(resend ? ["resend"] : []),
    ...(gmail ? ["gmail"] : []),
    ...(web3forms ? ["web3forms"] : []),
  ];

  return jsonResponse(request, {
    ok: configured.length > 0,
    configured,
    recipient: profile.email,
  });
}

export async function handleContactRequest(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  if (!isAllowedOrigin(origin)) {
    return jsonResponse(request, { ok: false, error: "Origin not allowed." }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse(request, { ok: false, error: "Payload exceeds 10 KB limit." }, 413);
  }

  const rawText = await request.text();
  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return jsonResponse(request, { ok: false, error: "Payload exceeds 10 KB limit." }, 413);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return jsonResponse(request, { ok: false, error: "Invalid JSON body." }, 400);
  }

  const parsed = contactSchema.safeParse(parsedJson);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid form input.";
    return jsonResponse(request, { ok: false, error: firstIssue }, 400);
  }

  // Honeypot check: silently accept bots without sending email
  if (parsed.data.company.trim() !== "") {
    return jsonResponse(request, { ok: true, message: "Thank you for reaching out." });
  }

  const ip = clientIp(request);
  if (!checkRateLimit(ip)) {
    return jsonResponse(
      request,
      { ok: false, error: "Too many messages from this IP. Please try again later." },
      429,
    );
  }

  const safeName = stripLineBreaks(parsed.data.name);
  const safeEmail = stripLineBreaks(parsed.data.email);
  const safeSubject = stripLineBreaks(parsed.data.subject);
  const safeMobile = stripLineBreaks(parsed.data.mobile || "");
  const safeMessage = parsed.data.message.trim();

  const recipient = cleanEnv(process.env.CONTACT_TO) || profile.email;
  const emailSubject = `[Portfolio] ${safeSubject} - ${safeName}`;

  const textBody = [
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    safeMobile ? `Mobile: ${safeMobile}` : null,
    `Subject: ${safeSubject}`,
    "",
    "Message:",
    safeMessage,
  ]
    .filter(Boolean)
    .join("\n");

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0a0a0c;color:#ffffff;border:1px solid #26262a;border-radius:12px;">
      <h2 style="margin:0 0 16px;color:#ff1a1a;">New Portfolio Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
      ${safeMobile ? `<p><strong>Mobile:</strong> ${escapeHtml(safeMobile)}</p>` : ""}
      <p><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
      <hr style="border:0;border-top:1px solid #26262a;margin:16px 0;" />
      <p style="white-space:pre-wrap;line-height:1.6;">${escapeHtml(safeMessage)}</p>
    </div>
  `;

  const errors: string[] = [];

  // 1. Resend
  const resendKey = cleanEnv(process.env.RESEND_API_KEY);
  if (resendKey) {
    try {
      const from = cleanEnv(process.env.CONTACT_FROM) || "Portfolio <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from,
          to: [recipient],
          reply_to: safeEmail,
          subject: emailSubject,
          html: htmlBody,
          text: textBody,
        }),
      });
      if (res.ok) {
        return jsonResponse(request, {
          ok: true,
          provider: "resend",
          message: "Message sent via Resend! Hari will reply within 24 business hours.",
        });
      }
      errors.push(`resend:${res.status}`);
    } catch {
      errors.push("resend:network");
    }
  }

  // 2. Gmail SMTP via nodemailer
  const gmailUser = cleanEnv(process.env.GMAIL_USER);
  const gmailPass = cleanEnv(process.env.GMAIL_APP_PASSWORD);
  if (gmailUser && gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPass },
      });
      await transporter.sendMail({
        from: `"${safeName} via Portfolio" <${gmailUser}>`,
        to: recipient,
        replyTo: safeEmail,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      });
      return jsonResponse(request, {
        ok: true,
        provider: "gmail",
        message: "Message sent! Hari will reply within 24 business hours.",
      });
    } catch {
      errors.push("gmail:smtp");
    }
  }

  // 3. Web3Forms
  const web3Key = cleanEnv(process.env.WEB3FORMS_ACCESS_KEY);
  if (web3Key) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          name: safeName,
          email: safeEmail,
          subject: emailSubject,
          message: textBody,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (res.ok && data.success) {
        return jsonResponse(request, {
          ok: true,
          provider: "web3forms",
          message: "Message sent! Hari will reply within 24 business hours.",
        });
      }
      errors.push(`web3forms:${res.status}`);
    } catch {
      errors.push("web3forms:network");
    }
  }

  if (errors.length === 0) {
    return jsonResponse(
      request,
      {
        ok: false,
        code: "not_configured",
        error:
          "Server email key is not set yet. Opening your email composer pre-filled with your message.",
      },
      503,
    );
  }

  return jsonResponse(
    request,
    {
      ok: false,
      error: "Email delivery failed across configured providers. Please retry or email Hari directly.",
    },
    502,
  );
}
