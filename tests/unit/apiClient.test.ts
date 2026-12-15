import { afterEach, describe, expect, it, vi } from 'vitest';
import { ENV } from '@/config/environment';
import { submitAppointmentRequest } from '@/services/api/appointment.service';
import { ApiClientError, apiRequest } from '@/services/api/client';
import { submitContactInquiry } from '@/services/api/contact.service';

describe('API Services & Frontend Preview Safety', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns honest preview mode without fake IDs when backend env is not configured', async () => {
    expect(ENV.isAppointmentApiConfigured).toBe(false);
    expect(ENV.isContactApiConfigured).toBe(false);

    const apptRes = await submitAppointmentRequest({
      patientName: 'Ramesh Joshi',
      mobileNumber: '9823012345',
      email: 'ramesh@example.com',
      preferredDepartment: 'Medical Oncology',
      preferredDoctor: 'Dr. Chakor Vora',
      preferredDate: '2026-12-20',
      preferredTime: 'Morning (09:30 AM – 12:30 PM)',
      reasonForAppointment: 'Consultation',
      privacyConsent: true,
    });

    expect(apptRes.submitted).toBe(false);
    expect(apptRes.mode).toBe('preview');
    expect(apptRes.referenceId).toBeUndefined();

    const contactRes = await submitContactInquiry({
      fullName: 'Ramesh Joshi',
      phone: '9823012345',
      email: 'ramesh@example.com',
      subject: 'OPD query',
      message: 'Please share consultation steps.',
      consent: true,
    });

    expect(contactRes.submitted).toBe(false);
    expect(contactRes.mode).toBe('preview');
    expect(contactRes.referenceId).toBeUndefined();
  });

  it('throws ApiClientError with 503 when calling apiRequest directly without backend URL', async () => {
    await expect(apiRequest('/appointments')).rejects.toBeInstanceOf(ApiClientError);
    await expect(apiRequest('/appointments')).rejects.toMatchObject({
      code: 'BACKEND_NOT_CONFIGURED',
      status: 503,
    });
  });
});
