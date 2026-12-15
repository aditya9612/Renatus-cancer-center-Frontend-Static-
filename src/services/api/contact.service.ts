import { ENV } from '@/config/environment';
import { apiRequest } from '@/services/api/client';
import type {
  ContactInquiryDto,
  ContactSubmissionResponse,
} from '@/services/api/types';

interface RawContactApiResponse {
  referenceId?: string;
  reference_id?: string;
  message?: string;
  statusMessage?: string;
  submittedAt?: string;
  submitted_at?: string;
}

/**
 * Submits a contact inquiry when FastAPI integration env vars are configured.
 * In Stage A (frontend-only), returns an honest preview summary with direct verified
 * hospital contact channels instead of generating mock ticket IDs.
 */
export async function submitContactInquiry(
  payload: ContactInquiryDto,
): Promise<ContactSubmissionResponse> {
  if (!ENV.isContactApiConfigured) {
    return {
      submitted: false,
      mode: 'preview',
      statusMessage:
        'Online inquiry submission is awaiting backend integration. Your message has not been transmitted online yet—please call 9403319191 or email reception@renatuscentre.com directly.',
      requestSummary: payload,
    };
  }

  const data = await apiRequest<RawContactApiResponse>(ENV.endpoints.contact, {
    method: 'POST',
    body: payload,
  });

  return {
    submitted: true,
    mode: 'api',
    referenceId: data.referenceId ?? data.reference_id,
    statusMessage:
      data.statusMessage ??
      data.message ??
      'Your inquiry has been received by our care desk. We will respond shortly.',
    submittedAt: data.submittedAt ?? data.submitted_at,
    requestSummary: payload,
  };
}
