import nodemailer from 'nodemailer';

export interface EnquiryPayload {
  source: string;
  enquiryType: string;
  name: string;
  phone: string;
  email: string;
  checkin: string;
  checkout: string;
  roomType: string;
  guests: string;
  mealPlan: string;
  message: string;
  extraFields: Array<{ label: string; value: string }>;
}

export class MailerConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MailerConfigError';
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || '587');
  const secure =
    process.env.SMTP_SECURE === 'true' || port === 465;

  if (!host && (!user || !pass)) {
    throw new MailerConfigError(
      'SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in .env.local.'
    );
  }

  return nodemailer.createTransport({
    host: host || 'smtp.gmail.com',
    port,
    secure,
    ...(user && pass ? { auth: { user, pass } } : {}),
    ...(process.env.SMTP_TLS_REJECT_UNAUTHORIZED === 'false'
      ? { tls: { rejectUnauthorized: false } }
      : {}),
  });
}

function buildRowsHtml(rows: Array<{ label: string; value: string }>): string {
  return rows
    .filter((r) => r.value)
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #ece7df;color:#6b645b;font-size:13px;font-weight:600;width:36%;vertical-align:top;">${escapeHtml(r.label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #ece7df;color:#1c1917;font-size:14px;vertical-align:top;">${escapeHtml(r.value)}</td>
      </tr>`
    )
    .join('');
}

export async function sendEnquiryEmails(payload: EnquiryPayload): Promise<{
  hotelMessageId: string;
  guestConfirmationSent: boolean;
}> {
  const transporter = createTransporter();

  const fromAddress =
    process.env.MAIL_FROM?.trim() ||
    (process.env.SMTP_USER?.trim()
      ? `"Hotel Dale View by Carlton Suites" <${process.env.SMTP_USER.trim()}>`
      : '"Hotel Dale View by Carlton Suites" <reservations@daleviewhotel.com>');

  const toAddress =
    process.env.MAIL_TO?.trim() ||
    process.env.SMTP_USER?.trim() ||
    'daleviewhotel@gmail.com';

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Source', value: payload.source },
    { label: 'Enquiry Type', value: payload.enquiryType },
    { label: 'Guest / Contact Name', value: payload.name },
    { label: 'Phone / WhatsApp', value: payload.phone },
    { label: 'Email', value: payload.email },
    { label: 'Check-In Date', value: payload.checkin },
    { label: 'Check-Out Date', value: payload.checkout },
    { label: 'Room / Category', value: payload.roomType },
    { label: 'Guests / Pax', value: payload.guests },
    { label: 'Meal Plan / Package', value: payload.mealPlan },
    ...payload.extraFields,
    { label: 'Message / Notes', value: payload.message },
  ];

  const textSummary = rows
    .filter((r) => r.value)
    .map((r) => `${r.label}: ${r.value}`)
    .join('\n');

  const htmlBody = `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#faf8f5;padding:24px;color:#1c1917;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e7dfd3;border-radius:14px;overflow:hidden;">
      <div style="background:#0d1014;padding:22px 26px;border-bottom:3px solid #aa8453;">
        <div style="color:#c5a374;font-size:11px;letter-spacing:3px;text-transform:uppercase;font-weight:700;">
          Hotel Dale View by Carlton Suites
        </div>
        <h2 style="margin:6px 0 0;color:#ffffff;font-size:20px;font-weight:600;">
          New ${escapeHtml(payload.enquiryType || 'Website')} Enquiry
        </h2>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;">
          ${buildRowsHtml(rows)}
        </table>
      </div>
      <div style="background:#f5f1ea;padding:14px 24px;font-size:12px;color:#6b645b;">
        Submitted via ${escapeHtml(payload.source)} • ${new Date().toISOString()}
      </div>
    </div>
  </div>`;

  const subject = `[Dale View] ${payload.enquiryType || 'Booking/Contact'} — ${payload.name} (${payload.phone})`;

  const info = await transporter.sendMail({
    from: fromAddress,
    to: toAddress,
    ...(payload.email ? { replyTo: payload.email } : {}),
    subject,
    text: textSummary,
    html: htmlBody,
  });

  let guestConfirmationSent = false;
  if (payload.email && process.env.SEND_GUEST_CONFIRMATION !== 'false') {
    try {
      await transporter.sendMail({
        from: fromAddress,
        to: payload.email,
        subject: 'Thank you for contacting Hotel Dale View by Carlton Suites, Manali',
        text:
          `Dear ${payload.name},\n\n` +
          `Thank you for reaching out to Hotel Dale View by Carlton Suites, Simsa Village, Manali.\n` +
          `We have received your enquiry (${payload.enquiryType || 'Booking / General'}) and our reservations desk will get back to you shortly.\n\n` +
          `For immediate assistance, call or WhatsApp us at +91 62841 06536.\n\n` +
          `Warm regards,\nHotel Dale View by Carlton Suites\n07 Mile, Kanyal Road, Simsa Village, Manali, HP 175131`,
        html: `
          <div style="font-family:Arial,Helvetica,sans-serif;background:#faf8f5;padding:24px;color:#1c1917;">
            <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e7dfd3;border-radius:14px;overflow:hidden;">
              <div style="background:#0d1014;padding:22px 26px;border-bottom:3px solid #aa8453;">
                <div style="color:#c5a374;font-size:11px;letter-spacing:3px;text-transform:uppercase;font-weight:700;">
                  DALE VIEW • BY CARLTON SUITES
                </div>
                <h2 style="margin:6px 0 0;color:#ffffff;font-size:20px;font-weight:600;">
                  We Have Received Your Enquiry
                </h2>
              </div>
              <div style="padding:24px;font-size:14px;line-height:1.6;color:#292524;">
                <p>Dear <strong>${escapeHtml(payload.name)}</strong>,</p>
                <p>Thank you for contacting <strong>Hotel Dale View by Carlton Suites</strong>, Manali. Our reservations desk has received your request and will reach out to you shortly with availability and tariffs.</p>
                <p style="margin:18px 0;padding:14px 16px;background:#faf8f5;border-left:3px solid #aa8453;border-radius:6px;font-size:13px;">
                  <strong>Direct Reservations Desk:</strong> +91 62841 06536<br/>
                  <strong>Email:</strong> daleviewhotel@gmail.com<br/>
                  <strong>Address:</strong> 07 Mile, Kanyal Road, Simsa Village, Manali, HP 175131
                </p>
                <p style="margin-bottom:0;">Warm regards,<br/><strong>Hotel Dale View by Carlton Suites</strong></p>
              </div>
            </div>
          </div>`,
      });
      guestConfirmationSent = true;
    } catch {
      guestConfirmationSent = false;
    }
  }

  return {
    hotelMessageId: info.messageId,
    guestConfirmationSent,
  };
}
