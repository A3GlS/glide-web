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

// Warm-container per-IP rate limit (max 5 signups per 10 minutes)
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

  const email = stripHeaderBreaks(String(raw.email ?? ''));
  const sourceRaw = stripHeaderBreaks(String(raw.source ?? 'glidesrc.com'));
  const source = sourceRaw.slice(0, 80) || 'glidesrc.com';

  if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
    return jsonResponse(400, {
      ok: false,
      code: 'INVALID_EMAIL',
      error: 'Enter a valid email address.',
    });
  }

  if (isRateLimited(getClientIp(request))) {
    return jsonResponse(429, {
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many signup attempts. Try again in a few minutes.',
    });
  }

  const mail = buildContactEmail({
    name: 'Monthly Glide diff subscriber',
    email,
    kind: 'Monthly Glide diff signup',
    area: source,
    areaLabel: 'Signup Placement',
    footerPath: '/',
    subject: `[Glide Diff] Subscriber: ${email}`,
    body: [
      'New Monthly Glide diff subscriber.',
      '',
      `Email:     ${email}`,
      `Placement: ${source}`,
      '',
      'Subscribed for monthly release notes and AST/MCP tips (zero spam).',
    ].join('\n'),
  });

  return sendSmtpMail({
    logPrefix: '[glide-web/api/subscribe]',
    fromLabel: 'Glide Diff',
    replyTo: email,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
    attachments: mail.attachments,
    notConfiguredMessage:
      'Signups are temporarily unavailable. Email srivarsankannan@gmail.com to join the Monthly Glide diff.',
    sendFailedMessage:
      'Could not save your signup right now. Try again or email srivarsankannan@gmail.com directly.',
  });
};
