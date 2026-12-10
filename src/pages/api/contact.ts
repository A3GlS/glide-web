import type { APIRoute } from 'astro';
import { buildContactEmail } from '../../lib/contact-mail-template';
import {
  EMAIL_RE,
  createRateLimiter,
  getClientIp,
  jsonResponse,
  sendSmtpMail,
  stripHeaderBreaks,
} from '../../lib/smtp-mail';

export const prerender = false;

// Simple warm-container per-IP rate limit (max 5 sends per 10 minutes)
const isRateLimited = createRateLimiter(10 * 60 * 1000, 5);

export const POST: APIRoute = async ({ request }) => {
  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse(400, { ok: false, code: 'INVALID_JSON', error: 'Invalid request payload.' });
  }

  // Honeypot spam trap: bots filling hidden "website" field get silent 200 without sending email
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return jsonResponse(200, { ok: true });
  }

  const name = stripHeaderBreaks(String(raw.name ?? ''));
  const email = stripHeaderBreaks(String(raw.email ?? ''));
  const kind = stripHeaderBreaks(String(raw.kind ?? 'General inquiry')) || 'General inquiry';
  const area = stripHeaderBreaks(String(raw.area ?? ''));
  const subject = stripHeaderBreaks(String(raw.subject ?? '')) || `[Glide] ${kind}`;
  const body = String(raw.body ?? '').trim();

  if (!name || name.length > 120) {
    return jsonResponse(400, {
      ok: false,
      code: 'INVALID_NAME',
      error: 'Please enter your name (max 120 chars).',
    });
  }
  if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
    return jsonResponse(400, {
      ok: false,
      code: 'INVALID_EMAIL',
      error: 'Please enter a valid email address.',
    });
  }
  if (!subject || subject.length > 200) {
    return jsonResponse(400, {
      ok: false,
      code: 'INVALID_SUBJECT',
      error: 'Please enter a subject (max 200 chars).',
    });
  }
  if (!body || body.length < 5 || body.length > 8000) {
    return jsonResponse(400, {
      ok: false,
      code: 'INVALID_BODY',
      error: 'Please enter a message between 5 and 8,000 characters.',
    });
  }

  if (isRateLimited(getClientIp(request))) {
    return jsonResponse(429, {
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many messages sent recently. Please try again in a few minutes.',
    });
  }

  const mail = buildContactEmail({
    name,
    email,
    kind,
    area,
    subject,
    body,
  });

  return sendSmtpMail({
    logPrefix: '[glide-web/api/contact]',
    fromLabel: 'Glide Contact',
    replyTo: `"${name.replaceAll('"', '')}" <${email}>`,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
    attachments: mail.attachments,
    notConfiguredMessage:
      'Email delivery is not enabled yet. Please email srivarsankannan@gmail.com directly.',
    sendFailedMessage:
      'Could not deliver message right now. Please try again or email srivarsankannan@gmail.com directly.',
  });
};
