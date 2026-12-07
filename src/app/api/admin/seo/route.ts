import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { DbConfigError } from '@/lib/db';
import {
  deletePageSeoOverride,
  getAllEffectivePageSeo,
  normalizeRouteKey,
  pageSeoExists,
  upsertPageSeo,
  type PageSeoInput,
} from '@/lib/seo-db';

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
    const pages = await getAllEffectivePageSeo();
    return NextResponse.json({ status: 'success', pages });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to list SEO settings:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to load SEO entries.' }, { status: 500 });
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
    const body = (await request.json()) as Partial<PageSeoInput>;
    if (!body.routeKey?.trim()) {
      return NextResponse.json(
        { status: 'error', message: 'Route path (e.g. /summer-offer) is required.' },
        { status: 400 }
      );
    }

    const normRoute = normalizeRouteKey(body.routeKey);
    if (await pageSeoExists(normRoute)) {
      return NextResponse.json(
        { status: 'error', message: `SEO entry for ${normRoute} already exists. Select it to update.` },
        { status: 409 }
      );
    }

    if (body.jsonLd?.trim()) {
      try {
        JSON.parse(body.jsonLd);
      } catch {
        return NextResponse.json(
          { status: 'error', message: 'JSON-LD must be valid JSON.' },
          { status: 400 }
        );
      }
    }

    const created = await upsertPageSeo({ ...body, routeKey: normRoute });
    revalidatePath(created.routeKey);
    revalidatePath('/sitemap.xml');
    revalidatePath('/llms.txt');

    return NextResponse.json({ status: 'success', page: created }, { status: 201 });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to create SEO entry:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to create SEO entry.' }, { status: 500 });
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
    const body = (await request.json()) as Partial<PageSeoInput>;
    if (!body.routeKey?.trim()) {
      return NextResponse.json(
        { status: 'error', message: 'routeKey is required.' },
        { status: 400 }
      );
    }

    if (body.jsonLd?.trim()) {
      try {
        JSON.parse(body.jsonLd);
      } catch {
        return NextResponse.json(
          { status: 'error', message: 'JSON-LD must be valid JSON.' },
          { status: 400 }
        );
      }
    }

    const updated = await upsertPageSeo(body as PageSeoInput);
    revalidatePath(updated.routeKey);
    revalidatePath('/sitemap.xml');
    revalidatePath('/llms.txt');

    return NextResponse.json({ status: 'success', page: updated });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to save SEO override:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to save SEO settings.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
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
    const { searchParams } = new URL(request.url);
    const routeKey = searchParams.get('routeKey')?.trim();
    if (!routeKey) {
      return NextResponse.json(
        { status: 'error', message: 'routeKey query param is required.' },
        { status: 400 }
      );
    }

    await deletePageSeoOverride(routeKey);
    revalidatePath(normalizeRouteKey(routeKey));
    revalidatePath('/sitemap.xml');
    revalidatePath('/llms.txt');

    return NextResponse.json({ status: 'success', resetRouteKey: routeKey });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to delete/reset SEO entry.' }, { status: 500 });
  }
}
