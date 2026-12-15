import { ENV } from '@/config/environment';
import { apiRequest } from '@/services/api/client';
import type {
  AppointmentRequestDto,
  AppointmentSubmissionResponse,
} from '@/services/api/types';

interface RawAppointmentApiResponse {
  referenceId?: string;
  reference_id?: string;
  message?: string;
  statusMessage?: string;
  submittedAt?: string;
  submitted_at?: string;
}

/**
 * Submits an appointment request when FastAPI integration env vars are configured.
 * In Stage A (frontend-only), returns a transparent preview state without fabricating
 * an appointment ID or claiming the request has been saved to hospital servers.
 */
export async function submitAppointmentRequest(
  payload: AppointmentRequestDto,
): Promise<AppointmentSubmissionResponse> {
  if (!ENV.isAppointmentApiConfigured) {
    return {
      submitted: false,
      mode: 'preview',
      statusMessage:
        'Online scheduling integration is pending backend connection. Your request has not been sent online yet—please confirm directly with our reception desk by phone, WhatsApp, or email.',
      requestSummary: payload,
    };
  }

  const data = await apiRequest<RawAppointmentApiResponse>(ENV.endpoints.appointments, {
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
      'Your appointment request has been received. Our reception team will contact you to confirm the exact OPD slot.',
    submittedAt: data.submittedAt ?? data.submitted_at,
    requestSummary: payload,
  };
}
