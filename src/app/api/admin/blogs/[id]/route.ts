import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { deleteBlog, getBlogById, updateBlog, type BlogInput } from '@/lib/blogs';
import { DbConfigError } from '@/lib/db';

export const runtime = 'nodejs';

export async function GET(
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
    return NextResponse.json({ status: 'error', message: 'Invalid blog id.' }, { status: 400 });
  }

  try {
    const blog = await getBlogById(numId);
    if (!blog) {
      return NextResponse.json({ status: 'error', message: 'Blog not found.' }, { status: 404 });
    }
    return NextResponse.json({ status: 'success', blog });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to load blog.' }, { status: 500 });
  }
}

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
    return NextResponse.json({ status: 'error', message: 'Invalid blog id.' }, { status: 400 });
  }

  try {
    const body = (await request.json()) as Partial<BlogInput>;
    const updated = await updateBlog(numId, body);
    if (!updated) {
      return NextResponse.json({ status: 'error', message: 'Blog not found.' }, { status: 404 });
    }

    revalidatePath('/blog');
    revalidatePath(`/blog/${updated.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ status: 'success', blog: updated });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    const code = (err as { code?: string }).code;
    if (code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { status: 'error', message: 'A blog post with this slug already exists.' },
        { status: 409 }
      );
    }
    console.error('Failed to update blog:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to update blog.' }, { status: 500 });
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
    return NextResponse.json({ status: 'error', message: 'Invalid blog id.' }, { status: 400 });
  }

  try {
    const existing = await getBlogById(numId);
    const deleted = await deleteBlog(numId);
    if (!deleted) {
      return NextResponse.json({ status: 'error', message: 'Blog not found.' }, { status: 404 });
    }

    revalidatePath('/blog');
    if (existing) revalidatePath(`/blog/${existing.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ status: 'success', deletedId: numId });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    return NextResponse.json({ status: 'error', message: 'Failed to delete blog.' }, { status: 500 });
  }
}
