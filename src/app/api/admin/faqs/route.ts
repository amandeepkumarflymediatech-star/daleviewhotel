import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { DbConfigError } from '@/lib/db';
import {
  createFaqInDb,
  deleteFaqFromDb,
  listAllFaqs,
  normalizeFaqPageKey,
  updateFaqInDb,
  type FaqInput,
} from '@/lib/faqs';

export const runtime = 'nodejs';

function unauthorizedOrUnconfigured(request: NextRequest) {
  if (!getAdminSecret()) {
    return NextResponse.json(
      { status: 'error', message: 'ADMIN_PASSWORD / ADMIN_API_KEY is not configured.' },
      { status: 503 }
    );
  }
  if (!isRequestAuthorized(request)) {
    return NextResponse.json({ status: 'error', message: 'Unauthorized' }, { status: 401 });
  }
  return null;
}

export async function GET(request: NextRequest) {
  const authErr = unauthorizedOrUnconfigured(request);
  if (authErr) return authErr;

  try {
    const faqs = await listAllFaqs();
    return NextResponse.json({ status: 'success', faqs });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to list FAQs:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to load FAQs.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const authErr = unauthorizedOrUnconfigured(request);
  if (authErr) return authErr;

  try {
    const body = (await request.json()) as Partial<FaqInput>;
    if (!body.question?.trim() || !body.answer?.trim()) {
      return NextResponse.json(
        { status: 'error', message: 'Question and answer are required.' },
        { status: 400 }
      );
    }

    const faq = await createFaqInDb({
      pageKey: body.pageKey || '/',
      question: body.question,
      answer: body.answer,
      sortOrder: body.sortOrder !== undefined ? Number(body.sortOrder) : 0,
      isActive: body.isActive !== false,
    });

    revalidatePath(faq.pageKey);
    return NextResponse.json({ status: 'success', faq }, { status: 201 });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to create FAQ:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to create FAQ.' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const authErr = unauthorizedOrUnconfigured(request);
  if (authErr) return authErr;

  try {
    const body = (await request.json()) as Partial<FaqInput> & { id?: number };
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ status: 'error', message: 'Valid FAQ id is required.' }, { status: 400 });
    }
    if (body.question !== undefined && !body.question.trim()) {
      return NextResponse.json({ status: 'error', message: 'Question cannot be empty.' }, { status: 400 });
    }
    if (body.answer !== undefined && !body.answer.trim()) {
      return NextResponse.json({ status: 'error', message: 'Answer cannot be empty.' }, { status: 400 });
    }

    const updated = await updateFaqInDb(id, {
      pageKey: body.pageKey,
      question: body.question,
      answer: body.answer,
      sortOrder: body.sortOrder !== undefined ? Number(body.sortOrder) : undefined,
      isActive: body.isActive,
    });

    if (!updated) {
      return NextResponse.json({ status: 'error', message: 'FAQ not found.' }, { status: 404 });
    }

    revalidatePath(updated.pageKey);
    if (body.pageKey) revalidatePath(normalizeFaqPageKey(body.pageKey));
    return NextResponse.json({ status: 'success', faq: updated });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to update FAQ:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to update FAQ.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const authErr = unauthorizedOrUnconfigured(request);
  if (authErr) return authErr;

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get('id'));
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ status: 'error', message: 'Valid id query param is required.' }, { status: 400 });
    }

    const deleted = await deleteFaqFromDb(id);
    if (!deleted) {
      return NextResponse.json({ status: 'error', message: 'FAQ not found.' }, { status: 404 });
    }

    revalidatePath(deleted.pageKey);
    return NextResponse.json({ status: 'success', deletedId: id });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json({ status: 'error', message: err.message }, { status: 503 });
    }
    console.error('Failed to delete FAQ:', err);
    return NextResponse.json({ status: 'error', message: 'Failed to delete FAQ.' }, { status: 500 });
  }
}
