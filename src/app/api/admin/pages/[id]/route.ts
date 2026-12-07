import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import {
  deleteCustomPage,
  getCustomPageById,
  updateCustomPage,
  type CustomPageInput,
} from '@/lib/custom-pages';
import { DbConfigError } from '@/lib/db';

export const runtime = 'nodejs';

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!getAdminSecret()) {
    return NextResponse.json(
      { status: 'error', message: 'ADMIN_PASSWORD / ADMIN_API_KEY is not configured.' },
      { status: 503 }
    );
  }
  if (!isRequestAuthorized(request)) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ status: 'error', message: 'Invalid page id.' }, { status: 400 });
  }

  try {
    const body = (await request.json()) as Partial<CustomPageInput>;
    const updated = await updateCustomPage(numId, body);
    if (!updated) {
      return NextResponse.json({ status: 'error', message: 'Page not found.' }, { status: 404 });
    }

    revalidatePath(`/${updated.slug}`);
    revalidatePath('/', 'layout');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ status: 'success', page: updated });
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
    const msg = err instanceof Error ? err.message : 'Failed to update page.';
    return NextResponse.json({ status: 'error', message: msg }, { status: 400 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!getAdminSecret()) {
    return NextResponse.json(
      { status: 'error', message: 'ADMIN_PASSWORD / ADMIN_API_KEY is not configured.' },
      { status: 503 }
    );
  }
  if (!isRequestAuthorized(request)) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ status: 'error', message: 'Invalid page id.' }, { status: 400 });
  }

  try {
    const existing = await getCustomPageById(numId);
    const deleted = await deleteCustomPage(numId);
    if (!deleted) {
      return NextResponse.json({ status: 'error', message: 'Page not found.' }, { status: 404 });
    }

    if (existing) revalidatePath(`/${existing.slug}`);
    revalidatePath('/', 'layout');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ status: 'success', deletedId: numId });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to delete page.' }, { status: 500 });
  }
}
