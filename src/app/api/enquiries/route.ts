import { NextRequest, NextResponse } from 'next/server';
import { getAdminSecret, isRequestAuthorized } from '@/lib/admin-auth';
import { DbConfigError } from '@/lib/db';
import {
  listEnquiries,
  updateEnquiryStatus,
  type EnquiryStatus,
} from '@/lib/enquiries';

export const runtime = 'nodejs';

const VALID_STATUSES: EnquiryStatus[] = [
  'new',
  'contacted',
  'confirmed',
  'cancelled',
];

export async function GET(request: NextRequest) {
  if (!getAdminSecret()) {
    return NextResponse.json(
      { status: 'error', message: 'ADMIN_API_KEY / ADMIN_PASSWORD is not configured.' },
      { status: 503 }
    );
  }

  if (!isRequestAuthorized(request)) {
    return NextResponse.json(
      { status: 'error', message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const rawStatus = searchParams.get('status') as EnquiryStatus | null;
    const status =
      rawStatus && VALID_STATUSES.includes(rawStatus) ? rawStatus : undefined;
    const limit = Number(searchParams.get('limit') || '50');
    const offset = Number(searchParams.get('offset') || '0');

    const enquiries = await listEnquiries({
      status,
      limit: Number.isFinite(limit) ? limit : 50,
      offset: Number.isFinite(offset) ? offset : 0,
    });

    return NextResponse.json({ status: 'success', count: enquiries.length, enquiries });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json(
        { status: 'error', message: err.message },
        { status: 503 }
      );
    }
    console.error('Failed to list enquiries:', err);
    return NextResponse.json(
      { status: 'error', message: 'Failed to query enquiries.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!getAdminSecret()) {
    return NextResponse.json(
      { status: 'error', message: 'ADMIN_API_KEY / ADMIN_PASSWORD is not configured.' },
      { status: 503 }
    );
  }

  if (!isRequestAuthorized(request)) {
    return NextResponse.json(
      { status: 'error', message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      id?: number | string;
      status?: EnquiryStatus;
    };
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { status: 'error', message: 'Valid positive integer id is required.' },
        { status: 400 }
      );
    }
    if (!body.status || !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json(
        {
          status: 'error',
          message: `status must be one of: ${VALID_STATUSES.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const updated = await updateEnquiryStatus(id, body.status);
    if (!updated) {
      return NextResponse.json(
        { status: 'error', message: 'Enquiry not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ status: 'success', id, newStatus: body.status });
  } catch (err) {
    if (err instanceof DbConfigError) {
      return NextResponse.json(
        { status: 'error', message: err.message },
        { status: 503 }
      );
    }
    console.error('Failed to update enquiry status:', err);
    return NextResponse.json(
      { status: 'error', message: 'Failed to update enquiry.' },
      { status: 500 }
    );
  }
}
