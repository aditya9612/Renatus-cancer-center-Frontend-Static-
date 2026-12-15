import { z } from 'zod';

const INDIAN_PHONE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getMaxBookingIsoDate(): string {
  const future = new Date();
  future.setDate(future.getDate() + 90);
  const year = future.getFullYear();
  const month = String(future.getMonth() + 1).padStart(2, '0');
  const day = String(future.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidRequestedDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return false;
  }
  const today = getTodayIsoDate();
  const maxDate = getMaxBookingIsoDate();
  return dateStr >= today && dateStr <= maxDate;
}

export const appointmentFormSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, 'Please enter the patient’s full name (at least 2 characters).')
    .max(80, 'Name must be under 80 characters.'),
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (value) => INDIAN_PHONE_REGEX.test(value.replace(/\s+/g, '')),
      'Please enter a valid 10-digit Indian mobile number (e.g., 9403319191).',
    ),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address for appointment coordination.'),
  preferredDepartment: z
    .string()
    .min(1, 'Please choose a department or specialty.'),
  preferredDoctor: z.string(),
  preferredDate: z
    .string()
    .min(1, 'Please select a preferred date.')
    .refine((dateStr) => dateStr >= getTodayIsoDate(), {
      message: 'Preferred consultation date cannot be in the past.',
    })
    .refine((dateStr) => dateStr <= getMaxBookingIsoDate(), {
      message: 'Please select a date within the next 90 days.',
    })
    .refine((dateStr) => isValidRequestedDate(dateStr), {
      message: 'Please enter a valid calendar date.',
    }),
  preferredTime: z
    .string()
    .min(1, 'Please select a preferred time window.'),
  reasonForAppointment: z
    .string()
    .trim()
    .min(3, 'Please briefly mention the reason for your consultation (at least 3 characters).')
    .max(600, 'Please keep your note under 600 characters.'),
  privacyConsent: z
    .boolean()
    .refine(
      (val) => val === true,
      'Please confirm you understand appointment slots require reception confirmation and consent to consultation coordination.',
    ),
});

export type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80, 'Name must be under 80 characters.'),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => INDIAN_PHONE_REGEX.test(value.replace(/\s+/g, '')),
      'Please enter a valid 10-digit Indian mobile number.',
    ),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please specify a short subject for your inquiry.')
    .max(120, 'Subject must be under 120 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief message (at least 10 characters).')
    .max(800, 'Message must be under 800 characters.'),
  consent: z
    .boolean()
    .refine(
      (val) => val === true,
      'Please consent to Renatus Cancer Centre contacting you regarding your inquiry.',
    ),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
