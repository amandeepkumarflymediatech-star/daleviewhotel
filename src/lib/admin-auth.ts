import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { NextRequest } from 'next/server';

export const ADMIN_COOKIE_NAME = 'daleview_admin_session';

export function getAdminSecret(): string | null {
  const secret =
    process.env.ADMIN_PASSWORD?.trim() || process.env.ADMIN_API_KEY?.trim();
  return secret || null;
}

function signPayload(payload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

export function createAdminToken(secret: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = `admin:${exp}`;
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const secret = getAdminSecret();
  if (!secret) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload.startsWith('admin:')) return false;

  const exp = Number(payload.slice(6));
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expected = signPayload(payload, secret);
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminSecretInput(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  const candidates = [
    process.env.ADMIN_PASSWORD?.trim(),
    process.env.ADMIN_API_KEY?.trim(),
  ].filter(Boolean) as string[];

  return candidates.some((c) => {
    const a = Buffer.from(trimmed, 'utf8');
    const b = Buffer.from(c, 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

export function isRequestAuthorized(request: NextRequest): boolean {
  const configuredSecret = getAdminSecret();
  if (!configuredSecret) return false;

  const headerKey = request.headers.get('x-admin-key')?.trim();
  if (headerKey && verifyAdminSecretInput(headerKey)) return true;

  const authHeader = request.headers.get('authorization')?.trim();
  const bearerKey = authHeader?.toLowerCase().startsWith('bearer ')
    ? authHeader.slice(7).trim()
    : null;
  if (bearerKey && verifyAdminSecretInput(bearerKey)) return true;

  const cookieToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(cookieToken);
}

export async function isServerSessionAuthorized(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}
