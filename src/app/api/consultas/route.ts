import { randomInt } from 'node:crypto';
import { NextResponse } from 'next/server';
import { guardInquiryRequest } from '@/lib/security/inquiry-guard';
import {
  hasValidationErrors,
  sanitizeInquiryInput,
  validateInquiry,
  type InquiryApiResponse,
  type InquiryPayload,
} from '@/lib/validation/inquiry';

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = randomInt(1000, 10000);
  return `ALT-${year}-${suffix}`;
}

export async function POST(
  request: Request
): Promise<NextResponse<InquiryApiResponse>> {
  const guard = await guardInquiryRequest(request);

  if (!guard.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: guard.message,
      },
      {
        status: guard.status,
        headers: guard.headers,
      }
    );
  }

  const sanitized = sanitizeInquiryInput(guard.body as Partial<InquiryPayload>);

  // Silent honeypot protection against automated form spam
  if (sanitized.website && sanitized.website.length > 0) {
    const { website: _ignored, ...safeSummary } = sanitized;
    void _ignored;
    return NextResponse.json(
      {
        ok: true,
        referenceId: generateReferenceId(),
        receivedAt: new Date().toISOString(),
        summary: safeSummary,
      },
      {
        status: 201,
        headers: guard.headers,
      }
    );
  }

  const fieldErrors = validateInquiry(sanitized);

  if (hasValidationErrors(fieldErrors)) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Revisá los campos señalados antes de enviar tu consulta.',
        fieldErrors,
      },
      {
        status: 422,
        headers: guard.headers,
      }
    );
  }

  const referenceId = generateReferenceId();
  const receivedAt = new Date().toISOString();
  const { website: _honeypot, ...summary } = sanitized;
  void _honeypot;

  // Privacy-safe structured operational log: strictly excludes PII (name, email, phone, organization, message).
  console.info('[Altamedic B2B Inquiry Accepted]', {
    referenceId,
    receivedAt,
    segment: summary.segment,
    productCategory: summary.productCategory,
    estimatedQuantity: summary.estimatedQuantity,
    inquiryType: summary.inquiryType,
    province: summary.province,
  });

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      receivedAt,
      summary,
    },
    {
      status: 201,
      headers: guard.headers,
    }
  );
}
