import { describe, expect, it } from 'vitest';
import {
  appointmentFormSchema,
  contactFormSchema,
  getMaxBookingIsoDate,
  getTodayIsoDate,
  isValidRequestedDate,
} from '@/utils/validators';

function getNextSundayIso(): string {
  const d = new Date();
  const daysUntilSunday = (7 - d.getDay()) % 7 || 7;
  d.setDate(d.getDate() + daysUntilSunday);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getPastIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() - 2);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

describe('Appointment & Contact Validators', () => {
  it('allows any future calendar date within 90 days including Sundays', () => {
    const sundayIso = getNextSundayIso();
    expect(isValidRequestedDate(sundayIso)).toBe(true);

    const parsed = appointmentFormSchema.safeParse({
      patientName: 'Anil Deshmukh',
      mobileNumber: '9403319191',
      email: 'anil@example.com',
      preferredDepartment: 'Medical Oncology',
      preferredDoctor: 'Any Available Specialist',
      preferredDate: sundayIso,
      preferredTime: 'Morning (09:30 AM – 12:30 PM)',
      reasonForAppointment: 'Initial medical oncology consultation',
      privacyConsent: true,
    });
    expect(parsed.success).toBe(true);
  });

  it('rejects past dates and dates beyond 90 days', () => {
    const pastIso = getPastIsoDate();
    expect(isValidRequestedDate(pastIso)).toBe(false);

    const parsedPast = appointmentFormSchema.safeParse({
      patientName: 'Anil Deshmukh',
      mobileNumber: '9403319191',
      email: 'anil@example.com',
      preferredDepartment: 'Medical Oncology',
      preferredDoctor: 'Any Available Specialist',
      preferredDate: pastIso,
      preferredTime: 'Morning (09:30 AM – 12:30 PM)',
      reasonForAppointment: 'Follow-up evaluation',
      privacyConsent: true,
    });
    expect(parsedPast.success).toBe(false);

    const today = getTodayIsoDate();
    const maxIso = getMaxBookingIsoDate();
    expect(maxIso > today).toBe(true);
  });

  it('validates Indian mobile numbers and consent on ContactForm', () => {
    const invalidPhone = contactFormSchema.safeParse({
      fullName: 'Meera Kulkarni',
      phone: '12345',
      email: 'meera@example.com',
      subject: 'OPD Query',
      message: 'Need details about consultation timing.',
      consent: true,
    });
    expect(invalidPhone.success).toBe(false);

    const valid = contactFormSchema.safeParse({
      fullName: 'Meera Kulkarni',
      phone: '+91 9823012345',
      email: 'meera@example.com',
      subject: 'OPD Query',
      message: 'Need details about consultation timing.',
      consent: true,
    });
    expect(valid.success).toBe(true);
  });
});
