import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { buildContactEmail } from '../../lib/contact-mail-template';

export const prerender = false;

const DEFAULT_RECIPIENT = 'srivarsankannan@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple warm-container per-IP rate limit (max 5 sends per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBucket = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBucket.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBucket.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBucket.set(ip, recent);
  return false;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function getEnv(name: string): string {
  const fromProcess = typeof process !== 'undefined' ? process.env[name] : undefined;
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[name];
  return (fromProcess ?? fromMeta ?? '').trim();
}

export const POST: APIRoute = async ({ request }) => {
  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, code: 'INVALID_JSON', error: 'Invalid request payload.' });
  }

  // Honeypot spam trap: bots filling hidden "website" field get silent 200 without sending email
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return json(200, { ok: true });
  }

  const name = stripHeaderBreaks(String(raw.name ?? ''));
  const email = stripHeaderBreaks(String(raw.email ?? ''));
  const kind = stripHeaderBreaks(String(raw.kind ?? 'General inquiry')) || 'General inquiry';
  const area = stripHeaderBreaks(String(raw.area ?? ''));
  const subject = stripHeaderBreaks(String(raw.subject ?? '')) || `[Glide] ${kind}`;
  const body = String(raw.body ?? '').trim();

  if (!name || name.length > 120) {
    return json(400, { ok: false, code: 'INVALID_NAME', error: 'Please enter your name (max 120 chars).' });
  }
  if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
    return json(400, { ok: false, code: 'INVALID_EMAIL', error: 'Please enter a valid email address.' });
  }
  if (!subject || subject.length > 200) {
    return json(400, { ok: false, code: 'INVALID_SUBJECT', error: 'Please enter a subject (max 200 chars).' });
  }
  if (!body || body.length < 5 || body.length > 8000) {
    return json(400, {
      ok: false,
      code: 'INVALID_BODY',
      error: 'Please enter a message between 5 and 8,000 characters.',
    });
  }

  const forwarded = request.headers.get('x-forwarded-for') || '';
  const clientIp = forwarded.split(',')[0]?.trim() || 'local';
  if (isRateLimited(clientIp)) {
    return json(429, {
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many messages sent recently. Please try again in a few minutes.',
    });
  }

  const recipient = getEnv('CONTACT_TO') || DEFAULT_RECIPIENT;
  const mail = buildContactEmail({
    name,
    email,
    kind,
    area,
    subject,
    body,
  });

  // Optional local dry-run verification without live SMTP credentials
  if (getEnv('SMTP_DRY_RUN') === 'true') {
    return json(200, {
      ok: true,
      dryRun: true,
      to: recipient,
      subject: mail.subject,
    });
  }

  // Match portfolio Vercel env vars (SMTP_USERNAME / SMTP_PASSWORD) with SMTP_USER / SMTP_PASS fallback
  const smtpUser = getEnv('SMTP_USERNAME') || getEnv('SMTP_USER');
  const smtpPassRaw = getEnv('SMTP_PASSWORD') || getEnv('SMTP_PASS');
  const smtpPass = smtpPassRaw.replace(/\s+/g, '');
  if (!smtpUser || !smtpPass) {
    console.error(
      '[glide-web/api/contact] Missing SMTP_USERNAME/SMTP_PASSWORD (or SMTP_USER/SMTP_PASS) environment variables.'
    );
    return json(503, {
      ok: false,
      code: 'SMTP_NOT_CONFIGURED',
      error:
        'Email delivery is not enabled yet. Please email srivarsankannan@gmail.com directly.',
    });
  }

  const smtpHost = getEnv('SMTP_HOST') || 'smtp.gmail.com';
  const smtpPort = Number(getEnv('SMTP_PORT') || '465');
  const smtpSecureEnv = getEnv('SMTP_SECURE');
  const smtpSecure = smtpSecureEnv ? smtpSecureEnv === 'true' : smtpPort === 465;
  const smtpFrom = getEnv('SMTP_FROM') || `Glide Contact <${smtpUser}>`;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 465,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const info = await transporter.sendMail({
      from: smtpFrom,
      to: recipient,
      replyTo: `"${name.replaceAll('"', '')}" <${email}>`,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      attachments: mail.attachments,
    });

    return json(200, {
      ok: true,
      messageId: info.messageId,
      to: recipient,
    });
  } catch (err) {
    console.error('[glide-web/api/contact] SMTP send failed:', err);
    return json(502, {
      ok: false,
      code: 'SMTP_SEND_FAILED',
      error: 'Could not deliver message right now. Please try again or email srivarsankannan@gmail.com directly.',
    });
  }
};
