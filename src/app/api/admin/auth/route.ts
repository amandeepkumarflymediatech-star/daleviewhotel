import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  getAdminSecret,
  isRequestAuthorized,
  verifyAdminSecretInput,
} from '@/lib/admin-auth';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const configured = Boolean(getAdminSecret());
  const authenticated = configured && isRequestAuthorized(request);
  return NextResponse.json({ configured, authenticated });
}

export async function POST(request: NextRequest) {
  const secret = getAdminSecret();
  if (!secret) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Set ADMIN_PASSWORD or ADMIN_API_KEY in .env.local to enable Admin login.',
      },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as { password?: string };
    if (!body.password || !verifyAdminSecretInput(body.password)) {
      return NextResponse.json(
        { status: 'error', message: 'Invalid admin password.' },
        { status: 401 }
      );
    }

    const token = createAdminToken(secret);
    const isHttps =
      request.nextUrl.protocol === 'https:' ||
      request.headers.get('x-forwarded-proto') === 'https';
    const res = NextResponse.json({ status: 'success', authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { status: 'error', message: 'Invalid login payload.' },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ status: 'success', authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return res;
}
