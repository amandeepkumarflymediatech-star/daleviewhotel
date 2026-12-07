import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import {
  createCustomPage,
  listAllCustomPages,
  type CustomPageInput,
} from '@/lib/custom-pages';
import { DbConfigError } from '@/lib/db';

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
    const pages = await listAllCustomPages();
    return NextResponse.json({ status: 'success', pages });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to load custom pages.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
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
    const body = (await request.json()) as Partial<CustomPageInput>;
    if (!body.title?.trim() || !body.content?.trim()) {
      return NextResponse.json(
        { status: 'error', message: 'Page title and content are required.' },
        { status: 400 }
      );
    }

    const page = await createCustomPage(body as CustomPageInput);
    revalidatePath(`/${page.slug}`);
    revalidatePath('/', 'layout');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ status: 'success', page }, { status: 201 });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    const code = (err as { code?: string }).code;
    if (code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { status: 'error', message: 'A custom page with this slug already exists.' },
        { status: 409 }
      );
    }
    const msg = err instanceof Error ? err.message : 'Failed to create page.';
    return NextResponse.json({ status: 'error', message: msg }, { status: 400 });
  }
}
