import nodemailer from 'nodemailer';
import type { ContactMailAttachment } from './contact-mail-template';

export const PUBLIC_CONTACT_EMAIL = 'hello@glidesrc.com';
export const DEFAULT_RECIPIENT = 'srivarsankannan@gmail.com';
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function jsonResponse(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export function getEnv(name: string): string {
  const fromProcess = typeof process !== 'undefined' ? process.env[name] : undefined;
  const fromMeta = (import.meta.env as Record<string, string | undefined>)[name];
  return (fromProcess ?? fromMeta ?? '').trim();
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for') || '';
  return forwarded.split(',')[0]?.trim() || 'local';
}

export function createRateLimiter(windowMs: number, maxRequests: number) {
  const bucket = new Map<string, number[]>();

  return function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (bucket.get(ip) ?? []).filter((ts) => now - ts < windowMs);
    if (recent.length >= maxRequests) {
      bucket.set(ip, recent);
      return true;
    }
    recent.push(now);
    bucket.set(ip, recent);
    return false;
  };
}

export interface SendSmtpMailOptions {
  logPrefix: string;
  fromLabel: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  attachments?: ContactMailAttachment[];
  notConfiguredMessage: string;
  sendFailedMessage: string;
}

export async function sendSmtpMail(options: SendSmtpMailOptions): Promise<Response> {
  // Match portfolio Vercel env vars (SMTP_USERNAME / SMTP_PASSWORD) with SMTP_USER / SMTP_PASS fallback
  const smtpUser = getEnv('SMTP_USERNAME') || getEnv('SMTP_USER');
  // Deliver directly to CONTACT_TO or SMTP_USERNAME (Gmail) to avoid circular forwarding loops via Cloudflare Routing
  const recipient = getEnv('CONTACT_TO') || smtpUser || DEFAULT_RECIPIENT;

  // Optional local dry-run verification without live SMTP credentials
  if (getEnv('SMTP_DRY_RUN') === 'true') {
    return jsonResponse(200, {
      ok: true,
      dryRun: true,
      to: PUBLIC_CONTACT_EMAIL,
      subject: options.subject,
    });
  }

  const smtpPassRaw = getEnv('SMTP_PASSWORD') || getEnv('SMTP_PASS');
  const smtpPass = smtpPassRaw.replace(/\s+/g, '');
  if (!smtpUser || !smtpPass) {
    console.error(
      `${options.logPrefix} Missing SMTP_USERNAME/SMTP_PASSWORD (or SMTP_USER/SMTP_PASS) environment variables.`
    );
    return jsonResponse(503, {
      ok: false,
      code: 'SMTP_NOT_CONFIGURED',
      error: options.notConfiguredMessage,
    });
  }

  const smtpHost = getEnv('SMTP_HOST') || 'smtp.gmail.com';
  const smtpPort = Number(getEnv('SMTP_PORT') || '465');
  const smtpSecureEnv = getEnv('SMTP_SECURE');
  const smtpSecure = smtpSecureEnv ? smtpSecureEnv === 'true' : smtpPort === 465;
  const smtpFrom = getEnv('SMTP_FROM') || `${options.fromLabel} <${smtpUser}>`;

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
      replyTo: options.replyTo,
      subject: options.subject,
      text: options.text,
      html: options.html,
      attachments: options.attachments,
    });

    return jsonResponse(200, {
      ok: true,
      messageId: info.messageId,
      to: PUBLIC_CONTACT_EMAIL,
    });
  } catch (err) {
    console.error(`${options.logPrefix} SMTP send failed:`, err);
    return jsonResponse(502, {
      ok: false,
      code: 'SMTP_SEND_FAILED',
      error: options.sendFailedMessage,
    });
  }
}
