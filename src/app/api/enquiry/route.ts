import { NextRequest, NextResponse } from 'next/server';
import { DbConfigError, isDatabaseConfigured } from '@/lib/db';
import { createEnquiry, updateEnquiryEmailDelivery } from '@/lib/enquiries';
import { MailerConfigError, sendEnquiryEmails, type EnquiryPayload } from '@/lib/mailer';
import { verifyTurnstileToken } from '@/lib/turnstile';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EXTRA_FIELD_LABELS: Record<string, string> = {
  contact_person: 'Contact Person / Agency',
  company_name: 'Company Name',
  gst_required: 'GST Invoice Required',
  college_name: 'College / University',
  bus_count: 'Buses / Vehicles',
  occasion_type: 'Occasion',
  addon: 'Requested Add-on',
};

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || '';
    const fields: Record<string, string> = {};

    if (contentType.includes('application/json')) {
      const json = (await request.json()) as Record<string, unknown>;
      for (const [k, v] of Object.entries(json)) {
        fields[k] = String(v ?? '').trim();
      }
    } else {
      const formData = await request.formData();
      for (const [k, v] of formData.entries()) {
        fields[k] = typeof v === 'string' ? v.trim() : '';
      }
    }

    // Anti-spam honeypot check
    if (fields.website_hp) {
      return NextResponse.json(
        { status: 'success', message: 'Thank you. Your enquiry has been logged.' },
        { status: 200 }
      );
    }

    const name = fields.name || '';
    const phone = fields.phone || '';
    const email = fields.email || '';

    if (!name || !phone) {
      return NextResponse.json(
        { status: 'error', message: 'Please provide your name and phone / WhatsApp number.' },
        { status: 400 }
      );
    }

    if (email && !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { status: 'error', message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const extraFields: Array<{ label: string; value: string }> = [];
    for (const [key, label] of Object.entries(EXTRA_FIELD_LABELS)) {
      if (fields[key]) {
        extraFields.push({ label, value: fields[key] });
      }
    }

    const payload: EnquiryPayload = {
      source: fields.source || fields.source_page || 'Website Enquiry Form',
      enquiryType: fields.enquiry_type || 'Booking / Contact Enquiry',
      name,
      phone,
      email,
      checkin: fields.checkin || fields.checkin_date || '',
      checkout: fields.checkout || fields.checkout_date || '',
      roomType: fields.room_type || '',
      guests: fields.guests || '',
      mealPlan: fields.meal_plan || '',
      message: fields.message || '',
      extraFields,
    };

    const ipAddress =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      null;
    const userAgent = request.headers.get('user-agent') || null;

    // 0. Verify Cloudflare Turnstile CAPTCHA if configured
    const turnstileToken =
      fields['cf-turnstile-response'] || fields.turnstileToken || '';
    const captchaCheck = await verifyTurnstileToken(turnstileToken, ipAddress);
    if (!captchaCheck.ok) {
      return NextResponse.json(
        {
          status: 'error',
          message:
            captchaCheck.message ||
            'Security verification failed. Please complete the CAPTCHA.',
        },
        { status: 400 }
      );
    }

    // 1. Save to MySQL if configured
    let enquiryId: number | null = null;
    let dbError: string | null = null;

    if (isDatabaseConfigured()) {
      try {
        enquiryId = await createEnquiry(payload, { ipAddress, userAgent });
      } catch (err) {
        dbError = err instanceof Error ? err.message : 'Database insert failed';
        console.error('MySQL enquiry insert failed:', err);
      }
    }

    // 2. Send email via Nodemailer
    let emailSent = false;
    let messageId: string | null = null;
    let guestConfirmationSent = false;
    let mailerNotConfigured = false;
    let mailError: string | null = null;

    try {
      const mailResult = await sendEnquiryEmails(payload);
      emailSent = true;
      messageId = mailResult.hotelMessageId;
      guestConfirmationSent = mailResult.guestConfirmationSent;
    } catch (err) {
      if (err instanceof MailerConfigError) {
        mailerNotConfigured = true;
        mailError = err.message;
      } else {
        mailError = err instanceof Error ? err.message : 'SMTP delivery failed';
        console.error('Nodemailer send failed:', err);
      }
    }

    // 3. Record email delivery status in MySQL if row was created
    if (enquiryId !== null) {
      try {
        await updateEnquiryEmailDelivery(enquiryId, {
          emailSent,
          messageId,
          error: mailError,
        });
      } catch (err) {
        console.error('MySQL email status update failed:', err);
      }
    }

    // 4. Return accurate status
    if (enquiryId !== null && emailSent) {
      return NextResponse.json({
        status: 'success',
        message: 'Thank you! Your enquiry has been saved and sent to our reservations desk.',
        enquiryId,
        savedToDb: true,
        emailSent: true,
        messageId,
        guestConfirmationSent,
      });
    }

    if (enquiryId !== null && !emailSent) {
      return NextResponse.json({
        status: 'success',
        message: `Thank you! Your enquiry (#${enquiryId}) has been saved to our reservations database.`,
        enquiryId,
        savedToDb: true,
        emailSent: false,
      });
    }

    if (enquiryId === null && emailSent) {
      return NextResponse.json({
        status: 'success',
        message: 'Thank you! Your enquiry has been sent to our reservations desk.',
        savedToDb: false,
        emailSent: true,
        messageId,
        guestConfirmationSent,
        ...(dbError ? { dbWarning: 'Database persistence unavailable.' } : {}),
      });
    }

    if (!isDatabaseConfigured() && mailerNotConfigured) {
      return NextResponse.json(
        {
          status: 'error',
          message:
            'Database and email service are not configured yet (set MYSQL_* and SMTP_* in .env.local). Please call +91 62841 06536 or use WhatsApp.',
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        status: 'error',
        message: 'Unable to submit enquiry right now. Please call +91 62841 06536 or use WhatsApp.',
      },
      { status: 502 }
    );
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json(
        { status: 'error', message: err.message },
        { status: 503 }
      );
    }
    console.error('Unexpected error in /api/enquiry:', err);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Unable to submit enquiry right now. Please call +91 62841 06536 or use WhatsApp.',
      },
      { status: 500 }
    );
  }
}
