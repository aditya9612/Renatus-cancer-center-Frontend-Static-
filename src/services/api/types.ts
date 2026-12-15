export interface AppointmentRequestDto {
  patientName: string;
  mobileNumber: string;
  email: string;
  preferredDepartment: string;
  preferredDoctor?: string;
  preferredDate: string;
  preferredTime: string;
  reasonForAppointment: string;
  privacyConsent: boolean;
}

export interface AppointmentSubmissionResponse {
  submitted: boolean;
  mode: 'api' | 'preview';
  referenceId?: string;
  statusMessage: string;
  submittedAt?: string;
  requestSummary: AppointmentRequestDto;
}

export interface ContactInquiryDto {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

export interface ContactSubmissionResponse {
  submitted: boolean;
  mode: 'api' | 'preview';
  referenceId?: string;
  statusMessage: string;
  submittedAt?: string;
  requestSummary: ContactInquiryDto;
}

export interface ApiErrorPayload {
  detail?: string;
  message?: string;
  code?: string;
}
