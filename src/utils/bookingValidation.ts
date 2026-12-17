import { z } from 'zod';
import { getTodayIsoDate, getMaxBookingIsoDate } from './validators';

const INDIAN_PHONE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

export const bookingFormSchema = z.object({
  // Step 1: Department
  department: z.string().min(1, 'Please select a department'),
  
  // Step 2: Doctor
  doctorId: z.string().min(1, 'Please select a doctor'),
  doctorName: z.string().min(1, 'Doctor name is required'),
  
  // Step 3: Date
  appointmentDate: z
    .string()
    .min(1, 'Please select an appointment date')
    .refine((dateStr) => dateStr >= getTodayIsoDate(), {
      message: 'Appointment date cannot be in the past',
    })
    .refine((dateStr) => dateStr <= getMaxBookingIsoDate(), {
      message: 'Please select a date within the next 90 days',
    }),
  
  // Step 4: Time
  appointmentTime: z.string().min(1, 'Please select a time slot'),
  appointmentTime24: z.string().min(1, 'Time conversion error'),
  
  // Step 5: Patient Info
  patientName: z
    .string()
    .trim()
    .min(2, 'Please enter full name (at least 2 characters)')
    .max(80, 'Name must be under 80 characters'),
  
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (value) => INDIAN_PHONE_REGEX.test(value.replace(/\s+/g, '')),
      'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9',
    ),
  
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address'),
  
  age: z
    .number()
    .int('Age must be a whole number')
    .min(0, 'Age cannot be negative')
    .max(120, 'Please enter a valid age')
    .optional(),
  
  dateOfBirth: z.string().optional(),
  
  gender: z.enum(['Male', 'Female', 'Other', 'Prefer not to say']).optional(),
  
  appointmentType: z.enum([
    'Initial Consultation',
    'Follow-up',
    'Second Opinion',
    'Screening'
  ]),
  
  consultationType: z.enum(['In-Person', 'Video Consultation']),
  
  symptoms: z
    .string()
    .trim()
    .min(5, 'Please describe your symptoms or reason for consultation (at least 5 characters)')
    .max(600, 'Please keep your description under 600 characters'),
  
  notes: z
    .string()
    .trim()
    .max(400, 'Additional notes must be under 400 characters')
    .optional(),
  
  privacyConsent: z
    .boolean()
    .refine(
      (val) => val === true,
      'Please consent to Renatus Cancer Centre contacting you regarding this appointment',
    ),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

// Partial schemas for step validation
export const departmentStepSchema = bookingFormSchema.pick({
  department: true,
});

export const doctorStepSchema = bookingFormSchema.pick({
  doctorId: true,
  doctorName: true,
});

export const dateStepSchema = bookingFormSchema.pick({
  appointmentDate: true,
});

export const timeStepSchema = bookingFormSchema.pick({
  appointmentTime: true,
  appointmentTime24: true,
});

export const patientInfoStepSchema = bookingFormSchema.pick({
  patientName: true,
  mobileNumber: true,
  email: true,
  age: true,
  gender: true,
  appointmentType: true,
  consultationType: true,
  symptoms: true,
  notes: true,
  privacyConsent: true,
});

export type DepartmentStepValues = z.infer<typeof departmentStepSchema>;
export type DoctorStepValues = z.infer<typeof doctorStepSchema>;
export type DateStepValues = z.infer<typeof dateStepSchema>;
export type TimeStepValues = z.infer<typeof timeStepSchema>;
export type PatientInfoStepValues = z.infer<typeof patientInfoStepSchema>;
