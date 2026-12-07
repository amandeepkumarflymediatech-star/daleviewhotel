import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { DbConfigError } from '@/lib/db';
import { getGlobalScripts, saveGlobalScripts } from '@/lib/settings';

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
    const settings = await getGlobalScripts();
    return NextResponse.json({ status: 'success', settings });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to load settings.' }, { status: 500 });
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
    const body = (await request.json()) as {
      headerScripts?: string;
      footerScripts?: string;
    };

    const settings = await saveGlobalScripts({
      headerScripts: body.headerScripts ?? '',
      footerScripts: body.footerScripts ?? '',
    });

    revalidatePath('/', 'layout');
    return NextResponse.json({ status: 'success', settings });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to save global scripts:', err);
    return NextResponse.json(
      { status: 'error', message: 'Failed to save global header/footer scripts.' },
      { status: 500 }
    );
  }
}
