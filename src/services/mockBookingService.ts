import type {
  AppointmentRequestPayload,
  AppointmentSubmissionResult,
  ContactInquiryPayload,
  ContactSubmissionResult,
} from '@/types';

/**
 * Isolated service layer for future FastAPI integration.
 * In this frontend-only phase, submissions resolve locally with explicit
 * demonstration metadata and are NOT transmitted to hospital systems.
 */
export async function submitAppointmentRequestDemo(
  payload: AppointmentRequestPayload,
  options?: { simulateError?: boolean },
): Promise<AppointmentSubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (options?.simulateError) {
    throw new Error(
      'Demo network error triggered: In live integration, please call reception directly on 9403319191.',
    );
  }

  const randomCode = Math.floor(100000 + Math.random() * 900000);
  return {
    referenceId: `DEMO-REN-${randomCode}`,
    submittedAt: new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
    isDemoSubmission: true,
    payload,
  };
}

export async function submitContactInquiryDemo(
  _payload: ContactInquiryPayload,
  options?: { simulateError?: boolean },
): Promise<ContactSubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 750));

  if (options?.simulateError) {
    throw new Error(
      'Demo submission error: Unable to send preview message. Please reach reception at reception@renatuscentre.com.',
    );
  }

  const randomCode = Math.floor(10000 + Math.random() * 90000);
  return {
    referenceId: `DEMO-INQ-${randomCode}`,
    submittedAt: new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
    isDemoSubmission: true,
  };
}
