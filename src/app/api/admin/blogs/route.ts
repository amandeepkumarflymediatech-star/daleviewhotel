import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { createBlog, listAllBlogs, type BlogInput } from '@/lib/blogs';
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
    const blogs = await listAllBlogs();
    return NextResponse.json({ status: 'success', blogs });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to list blogs:', err);
    return NextResponse.json(
      { status: 'error', message: 'Failed to load blogs from MySQL.' },
      { status: 500 }
    );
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
    const body = (await request.json()) as Partial<BlogInput>;
    if (!body.title?.trim() || !body.content?.trim()) {
      return NextResponse.json(
        { status: 'error', message: 'Blog title and content are required.' },
        { status: 400 }
      );
    }

    const blog = await createBlog({
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      content: body.content,
      coverImage: body.coverImage,
      author: body.author,
      category: body.category,
      tags: body.tags,
      status: body.status,
      publishedAt: body.publishedAt,
      seoTitle: body.seoTitle,
      seoDescription: body.seoDescription,
      seoKeywords: body.seoKeywords,
      ogTitle: body.ogTitle,
      ogDescription: body.ogDescription,
      ogImage: body.ogImage,
      canonicalUrl: body.canonicalUrl,
    });

    revalidatePath('/blog');
    revalidatePath(`/blog/${blog.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ status: 'success', blog }, { status: 201 });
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
    console.error('Failed to create blog:', err);
    return NextResponse.json(
      { status: 'error', message: 'Failed to create blog post.' },
      { status: 500 }
    );
  }
}
