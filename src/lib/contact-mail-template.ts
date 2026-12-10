import {
  EMAIL_FOOTER_NIGHT_PNG_BASE64,
  EMAIL_HERO_SKY_PNG_BASE64,
} from './email-assets';

export interface ContactMailPayload {
  name: string;
  email: string;
  kind: string;
  area?: string;
  subject: string;
  body: string;
  submittedAtIso?: string;
  areaLabel?: string;
  footerPath?: string;
}

export interface ContactMailAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
  cid: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function preventAutoLink(value: string): string {
  return escapeHtml(value).replaceAll('.', '&#8203;.').replaceAll('@', '&#8203;@');
}

function formatBodyHtml(body: string): string {
  return escapeHtml(body)
    .replaceAll('\r\n', '\n')
    .replaceAll('\r', '\n')
    .split('\n\n')
    .map((para, idx, arr) => {
      const mb = idx === arr.length - 1 ? '0' : '14px';
      return `<p style="margin:0 0 ${mb} 0;line-height:1.68;color:#181a20;">${para.replaceAll('\n', '<br />')}</p>`;
    })
    .join('');
}

function badgeTheme(kind: string): {
  accent: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
} {
  const lower = kind.toLowerCase();
  if (lower.includes('bug')) {
    return {
      accent: '#e11d48',
      pillBg: '#fff1f2',
      pillBorder: '#e11d48',
      pillText: '#9f1239',
    };
  }
  if (lower.includes('adapter') || lower.includes('feature')) {
    return {
      accent: '#0284c7',
      pillBg: '#f0f9ff',
      pillBorder: '#0284c7',
      pillText: '#075985',
    };
  }
  if (lower.includes('sprint')) {
    return {
      accent: '#d97706',
      pillBg: '#fffbeb',
      pillBorder: '#d97706',
      pillText: '#92400e',
    };
  }
  if (lower.includes('contribution') || lower.includes('diff') || lower.includes('subscribe')) {
    return {
      accent: '#059669',
      pillBg: '#ecfdf5',
      pillBorder: '#059669',
      pillText: '#065f46',
    };
  }
  return {
    accent: '#0e0f12',
    pillBg: '#ffffff',
    pillBorder: '#0e0f12',
    pillText: '#0e0f12',
  };
}

export function buildContactEmail(payload: ContactMailPayload): {
  subject: string;
  html: string;
  text: string;
  attachments: ContactMailAttachment[];
} {
  const submittedAt = payload.submittedAtIso || new Date().toISOString();
  const formattedTime = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(submittedAt));

  const areaLine = payload.area && payload.area !== 'Not applicable' ? payload.area : null;
  const theme = badgeTheme(payload.kind);
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeKind = escapeHtml(payload.kind);
  const safeArea = areaLine ? escapeHtml(areaLine) : null;
  const safeAreaLabel = escapeHtml(payload.areaLabel || 'Contribution Area');
  const footerPath = payload.footerPath || '/contact';
  const safeFooterHref = `https://www.glidesrc.com${footerPath === '/' ? '' : footerPath}`;
  const safeFooterText = `glidesrc&#8203;.com${footerPath === '/' ? '' : escapeHtml(footerPath)}`;
  const safeSubject = escapeHtml(payload.subject);
  const initial = escapeHtml((payload.name.trim()[0] || 'G').toUpperCase());
  const replySubject = encodeURIComponent(
    payload.subject.toLowerCase().startsWith('re:') ? payload.subject : `Re: ${payload.subject}`
  );
  const replyHref = `mailto:${encodeURIComponent(payload.email)}?subject=${replySubject}`;

  const textLines = [
    'GLIDE CONTACT SUBMISSION (glidesrc.com/contact)',
    '===============================================',
    `From:         ${payload.name} <${payload.email}>`,
    `Request type: ${payload.kind}`,
  ];
  if (areaLine) {
    textLines.push(`Area:         ${areaLine}`);
  }
  textLines.push(
    `Subject:      ${payload.subject}`,
    `Sent:         ${formattedTime} IST (${submittedAt})`,
    '',
    'Message:',
    '-----------------------------------------------',
    payload.body,
    '-----------------------------------------------',
    'Hit Reply in your inbox to respond directly to the sender.'
  );

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    <title>${safeSubject}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#e5e7ec;color:#0e0f12;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#e5e7ec;padding:28px 14px;">
      <tr>
        <td align="center">
          <!-- Main Website-Themed Frame -->
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#f5f6f8;border:2px solid #0e0f12;box-shadow:6px 6px 0 #181a20;">

            <!-- 1. Hero Sky Band (Carbon pixel grid + Bayer dither + uploaded pixel clouds + brushed-chrome glide logo + 3-layer stepped horizon) -->
            <tr>
              <td style="padding:0;margin:0;background-color:#0e0f12;line-height:0;font-size:0;">
                <a href="https://www.glidesrc.com" style="display:block;text-decoration:none;">
                  <img
                    src="cid:glide-hero-sky"
                    width="600"
                    height="156"
                    alt="Glide — glidesrc.com direct contact"
                    style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:none;text-decoration:none;"
                  />
                </a>
              </td>
            </tr>

            <!-- 2. Daylight Ash Band (#F5F6F8 — matches #safe-edits section of glidesrc.com) -->
            <tr>
              <td style="background-color:#f5f6f8;padding:22px 28px 16px 28px;">
                <!-- Category Pill + Timestamp -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" valign="middle">
                      <span style="display:inline-block;padding:5px 10px;background-color:${theme.pillBg};border:1.5px solid ${theme.pillBorder};color:${theme.pillText};font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">&#10022; ${safeKind}</span>
                    </td>
                    <td align="right" valign="middle" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:#525866;">
                      ${escapeHtml(formattedTime)} IST
                    </td>
                  </tr>
                </table>

                <!-- Subject Heading -->
                <h1 style="margin:14px 0 0 0;font-size:22px;line-height:1.28;font-weight:700;letter-spacing:-0.02em;color:#0e0f12;">
                  ${safeSubject}
                </h1>
              </td>
            </tr>

            <!-- Sender Card (Sharp monochrome pixel frame on daylight ash) -->
            <tr>
              <td style="background-color:#f5f6f8;padding:0 28px 16px 28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#ffffff;border:1.5px solid #0e0f12;box-shadow:3px 3px 0 #181a20;">
                  <tr>
                    <td style="padding:16px 18px;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td width="52" valign="middle">
                            <div style="width:42px;height:42px;background-color:#0e0f12;color:#f5f6f8;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:18px;font-weight:700;line-height:42px;text-align:center;">
                              ${initial}
                            </div>
                          </td>
                          <td valign="middle">
                            <div style="font-size:16px;font-weight:700;color:#0e0f12;line-height:1.25;">${safeName}</div>
                            <div style="margin-top:3px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;">
                              <a href="mailto:${safeEmail}" style="color:#4b5563;text-decoration:none;">${preventAutoLink(payload.email)}</a>
                            </div>
                          </td>
                          <td align="right" valign="middle" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:#6b7280;">
                            DIRECT SMTP
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 18px;background-color:#f8f9fb;border-top:1px solid #dfe2ea;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td width="${safeArea ? '48%' : '100%'}" valign="top">
                            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:0.08em;text-transform:uppercase;color:#6b7280;margin-bottom:3px;">Request Type</div>
                            <div style="font-size:13px;font-weight:600;color:#0e0f12;">${safeKind}</div>
                          </td>
                          ${
                            safeArea
                              ? `<td width="4%" style="font-size:0;line-height:0;">&nbsp;</td>
                          <td width="48%" valign="top">
                            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:0.08em;text-transform:uppercase;color:#6b7280;margin-bottom:3px;">${safeAreaLabel}</div>
                            <div style="font-size:13px;font-weight:600;color:#0e0f12;">${safeArea}</div>
                          </td>`
                              : ''
                          }
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Body Card -->
            <tr>
              <td style="background-color:#f5f6f8;padding:0 28px 20px 28px;">
                <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;color:#525866;margin-bottom:8px;">
                  Message Body
                </div>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#ffffff;border:1.5px solid #0e0f12;border-left:5px solid ${theme.accent};box-shadow:3px 3px 0 #181a20;">
                  <tr>
                    <td style="padding:18px 20px;font-size:15px;color:#181a20;">
                      ${formatBodyHtml(payload.body)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Website-Matched Sharp Action Buttons -->
            <tr>
              <td style="background-color:#f5f6f8;padding:0 28px 26px 28px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="background-color:#0e0f12;border:1.5px solid #0e0f12;box-shadow:3px 3px 0 #9fa3b0;">
                      <a href="${replyHref}" style="display:inline-block;padding:12px 20px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#f5f6f8;text-decoration:none;">
                        Reply to ${safeName} &rarr;
                      </a>
                    </td>
                    <td width="12" style="font-size:0;line-height:0;">&nbsp;</td>
                    <td style="background-color:#ffffff;border:1.5px solid #0e0f12;">
                      <a href="https://github.com/SrivarsanK/Glide" style="display:inline-block;padding:12px 16px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#0e0f12;text-decoration:none;">
                        GitHub Repo &#8599;
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- 3. Flipped Cloud Horizon + Night Sky Mascot Band (.band-close match) -->
            <tr>
              <td style="padding:0;margin:0;background-color:#0e0f12;line-height:0;font-size:0;">
                <img
                  src="cid:glide-footer-night"
                  width="600"
                  height="96"
                  alt="Your source files are the design — Glide"
                  style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:none;text-decoration:none;"
                />
              </td>
            </tr>

            <!-- Compact Carbon Utility Bar -->
            <tr>
              <td style="background-color:#0a0b0e;padding:13px 28px;border-top:1px solid #222631;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:#8f96a6;">
                      Sent via <a href="${safeFooterHref}" style="color:#d1d5db;text-decoration:none;">${safeFooterText}</a>
                    </td>
                    <td align="right" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:#8f96a6;">
                      Reply-To: <span style="color:#d1d5db;">${preventAutoLink(payload.email)}</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject: payload.subject,
    html,
    text: textLines.join('\n'),
    attachments: [
      {
        filename: 'glide-hero-sky.png',
        content: Buffer.from(EMAIL_HERO_SKY_PNG_BASE64, 'base64'),
        contentType: 'image/png',
        cid: 'glide-hero-sky',
      },
      {
        filename: 'glide-footer-night.png',
        content: Buffer.from(EMAIL_FOOTER_NIGHT_PNG_BASE64, 'base64'),
        contentType: 'image/png',
        cid: 'glide-footer-night',
      },
    ],
  };
}
