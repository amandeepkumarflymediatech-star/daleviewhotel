import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { DbConfigError } from '@/lib/db';
import {
  buildDynamicLlmsTxt,
  buildDynamicRobotsTxt,
  getSeoFilesConfig,
  saveSeoFilesConfig,
  type SeoFilesConfig,
} from '@/lib/seo-files';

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
    const [config, robotsPreview, llmsPreview] = await Promise.all([
      getSeoFilesConfig(),
      buildDynamicRobotsTxt(),
      buildDynamicLlmsTxt(),
    ]);
    return NextResponse.json({
      status: 'success',
      config,
      robotsPreview,
      llmsPreview,
    });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to load SEO files.' }, { status: 500 });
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
    const body = (await request.json()) as Partial<SeoFilesConfig>;
    const config = await saveSeoFilesConfig(body);
    const [robotsPreview, llmsPreview] = await Promise.all([
      buildDynamicRobotsTxt(),
      buildDynamicLlmsTxt(),
    ]);

    revalidatePath('/sitemap.xml');
    revalidatePath('/robots.txt');
    revalidatePath('/llms.txt');
    revalidatePath('/llms.text');

    return NextResponse.json({
      status: 'success',
      config,
      robotsPreview,
      llmsPreview,
    });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json(
      { status: 'error', message: 'Failed to save SEO crawl files.' },
      { status: 500 }
    );
  }
}
