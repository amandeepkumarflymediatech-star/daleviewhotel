import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { DbConfigError } from '@/lib/db';
import {
  listAllPageContentOverrides,
  upsertPageContentOverride,
} from '@/lib/page-content';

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
    const overrides = await listAllPageContentOverrides();
    return NextResponse.json({ status: 'success', overrides });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to load page content overrides.' }, { status: 500 });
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
      routeKey?: string;
      announcementText?: string;
      customSectionTitle?: string;
      customSectionHtml?: string;
      isActive?: boolean;
    };

    if (!body.routeKey?.trim()) {
      return NextResponse.json({ status: 'error', message: 'routeKey is required.' }, { status: 400 });
    }

    const override = await upsertPageContentOverride({
      routeKey: body.routeKey,
      announcementText: body.announcementText,
      customSectionTitle: body.customSectionTitle,
      customSectionHtml: body.customSectionHtml,
      isActive: body.isActive,
    });

    revalidatePath(body.routeKey.trim());
    return NextResponse.json({ status: 'success', override });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to save page content.' }, { status: 500 });
  }
}
