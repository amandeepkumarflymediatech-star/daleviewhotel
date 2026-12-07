import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady } from './db';
import type { EnquiryPayload } from './mailer';

export type EnquiryStatus = 'new' | 'contacted' | 'confirmed' | 'cancelled';

export interface EnquiryRecord {
  id: number;
  source: string;
  enquiryType: string;
  name: string;
  phone: string;
  email: string | null;
  checkinDate: string | null;
  checkoutDate: string | null;
  roomType: string | null;
  guests: string | null;
  mealPlan: string | null;
  message: string | null;
  extraFields: Array<{ label: string; value: string }> | null;
  emailSent: boolean;
  emailMessageId: string | null;
  emailError: string | null;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

function normalizeDateInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : null;
}

export async function createEnquiry(
  payload: EnquiryPayload,
  meta?: { ipAddress?: string | null; userAgent?: string | null }
): Promise<number> {
  const pool = await ensureDatabaseReady();

  const extraJson =
    payload.extraFields.length > 0 ? JSON.stringify(payload.extraFields) : null;

  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO enquiries (
      source, enquiry_type, name, phone, email,
      checkin_date, checkout_date, room_type, guests, meal_plan,
      message, extra_fields, ip_address, user_agent
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.source.slice(0, 120),
      payload.enquiryType.slice(0, 120),
      payload.name.slice(0, 150),
      payload.phone.slice(0, 50),
      payload.email ? payload.email.slice(0, 180) : null,
      normalizeDateInput(payload.checkin),
      normalizeDateInput(payload.checkout),
      payload.roomType ? payload.roomType.slice(0, 150) : null,
      payload.guests ? payload.guests.slice(0, 120) : null,
      payload.mealPlan ? payload.mealPlan.slice(0, 150) : null,
      payload.message || null,
      extraJson,
      meta?.ipAddress ? meta.ipAddress.slice(0, 64) : null,
      meta?.userAgent ? meta.userAgent.slice(0, 255) : null,
    ]
  );

  return result.insertId;
}

export async function updateEnquiryEmailDelivery(
  id: number,
  info: { emailSent: boolean; messageId?: string | null; error?: string | null }
): Promise<void> {
  const pool = await ensureDatabaseReady();
  await pool.execute(
    `UPDATE enquiries
     SET email_sent = ?, email_message_id = ?, email_error = ?
     WHERE id = ?`,
    [
      info.emailSent ? 1 : 0,
      info.messageId ? info.messageId.slice(0, 255) : null,
      info.error || null,
      id,
    ]
  );
}

interface EnquiryRow extends RowDataPacket {
  id: number;
  source: string;
  enquiry_type: string;
  name: string;
  phone: string;
  email: string | null;
  checkin_date: Date | string | null;
  checkout_date: Date | string | null;
  room_type: string | null;
  guests: string | null;
  meal_plan: string | null;
  message: string | null;
  extra_fields: string | Array<{ label: string; value: string }> | null;
  email_sent: number;
  email_message_id: string | null;
  email_error: string | null;
  status: EnquiryStatus;
  created_at: Date | string;
  updated_at: Date | string;
}

function formatDateValue(v: Date | string | null): string | null {
  if (!v) return null;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
}

function formatTimestampValue(v: Date | string): string {
  if (v instanceof Date) return v.toISOString();
  return String(v);
}

export async function listEnquiries(options?: {
  status?: EnquiryStatus;
  limit?: number;
  offset?: number;
}): Promise<EnquiryRecord[]> {
  const pool = await ensureDatabaseReady();
  const limit = Math.min(Math.max(options?.limit ?? 50, 1), 200);
  const offset = Math.max(options?.offset ?? 0, 0);

  const params: Array<string | number> = [];
  let where = '';
  if (options?.status) {
    where = 'WHERE status = ?';
    params.push(options.status);
  }

  const [rows] = await pool.query<EnquiryRow[]>(
    `SELECT id, source, enquiry_type, name, phone, email,
            checkin_date, checkout_date, room_type, guests, meal_plan,
            message, extra_fields, email_sent, email_message_id, email_error,
            status, created_at, updated_at
     FROM enquiries
     ${where}
     ORDER BY created_at DESC, id DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return rows.map((row) => {
    let extraFields: Array<{ label: string; value: string }> | null = null;
    if (Array.isArray(row.extra_fields)) {
      extraFields = row.extra_fields;
    } else if (typeof row.extra_fields === 'string' && row.extra_fields) {
      try {
        extraFields = JSON.parse(row.extra_fields) as Array<{
          label: string;
          value: string;
        }>;
      } catch {
        extraFields = null;
      }
    }

    return {
      id: Number(row.id),
      source: row.source,
      enquiryType: row.enquiry_type,
      name: row.name,
      phone: row.phone,
      email: row.email,
      checkinDate: formatDateValue(row.checkin_date),
      checkoutDate: formatDateValue(row.checkout_date),
      roomType: row.room_type,
      guests: row.guests,
      mealPlan: row.meal_plan,
      message: row.message,
      extraFields,
      emailSent: Boolean(row.email_sent),
      emailMessageId: row.email_message_id,
      emailError: row.email_error,
      status: row.status,
      createdAt: formatTimestampValue(row.created_at),
      updatedAt: formatTimestampValue(row.updated_at),
    };
  });
}

export async function updateEnquiryStatus(
  id: number,
  status: EnquiryStatus
): Promise<boolean> {
  const pool = await ensureDatabaseReady();
  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE enquiries SET status = ? WHERE id = ?`,
    [status, id]
  );
  return result.affectedRows > 0;
}
