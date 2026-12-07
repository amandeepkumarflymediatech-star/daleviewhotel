import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { DbConfigError } from '@/lib/db';
import {
  getSiteBranding,
  saveSiteBranding,
  type SiteBrandingConfig,
} from '@/lib/site-config';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  if (!getAdminSecret()) {
    return NextResponse.json(
      { status: 'error', message: 'ADMIN_PASSWORD / ADMIN_API_KEY is not configured.' },
      { status: 503 }
    );
  }
  if (!isRequestAuthorized(request)) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const branding = await getSiteBranding();
    return NextResponse.json({ status: 'success', branding });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to load site branding.' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!getAdminSecret()) {
    return NextResponse.json(
      { status: 'error', message: 'ADMIN_PASSWORD / ADMIN_API_KEY is not configured.' },
      { status: 503 }
    );
  }
  if (!isRequestAuthorized(request)) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<SiteBrandingConfig>;
    const branding = await saveSiteBranding(body);
    revalidatePath('/', 'layout');
    return NextResponse.json({ status: 'success', branding });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to save site branding.' }, { status: 500 });
  }
}
