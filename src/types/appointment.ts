export type BookingStep = 
  | 'department' 
  | 'doctor' 
  | 'date' 
  | 'time' 
  | 'patient-info' 
  | 'review';

export type AppointmentType = 
  | 'Initial Consultation' 
  | 'Follow-up' 
  | 'Second Opinion' 
  | 'Screening';

export type ConsultationType = 
  | 'In-Person' 
  | 'Video Consultation';

export type Gender = 'Male' | 'Female' | 'Other' | 'Prefer not to say';

export interface TimeSlot {
  id: string;
  time: string; // Format: "10:30 AM"
  time24: string; // Format: "10:30:00"
  available: boolean;
  booked?: boolean;
}

export interface DoctorSchedule {
  doctorId: string;
  doctorName: string;
  workingDays: number[]; // 0 = Sunday, 1 = Monday, etc.
  startTime: string; // "09:30"
  endTime: string; // "17:30"
  slotDuration: number; // in minutes
  breakTimes?: Array<{ start: string; end: string }>;
  leaves?: string[]; // ISO date strings
}

export interface BookingFormData {
  // Step 1: Department
  department: string;
  
  // Step 2: Doctor
  doctorId: string;
  doctorName: string;
  
  // Step 3: Date
  appointmentDate: string; // ISO date string YYYY-MM-DD
  
  // Step 4: Time
  appointmentTime: string; // "10:30 AM"
  appointmentTime24: string; // "10:30:00"
  
  // Step 5: Patient Info
  patientName: string;
  mobileNumber: string;
  email: string;
  age?: number;
  dateOfBirth?: string;
  gender?: Gender;
  appointmentType: AppointmentType;
  consultationType: ConsultationType;
  symptoms: string;
  notes?: string;
  
  // Consent
  privacyConsent: boolean;
}

export interface BookingState {
  currentStep: BookingStep;
  formData: Partial<BookingFormData>;
  completedSteps: BookingStep[];
}

export type SlotAvailabilityStatus = 
  | 'loading'
  | 'available'
  | 'no-slots'
  | 'fully-booked'
  | 'doctor-unavailable'
  | 'error';

export interface SlotAvailabilityState {
  status: SlotAvailabilityStatus;
  slots: TimeSlot[];
  errorMessage?: string;
}

export interface BookingSubmissionState {
  status: 'idle' | 'submitting' | 'success' | 'error' | 'conflict';
  errorMessage?: string;
  referenceId?: string;
}
