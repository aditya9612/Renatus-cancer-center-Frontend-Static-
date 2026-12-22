import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, User, Phone, Mail, Calendar, Info } from 'lucide-react';
import { useBooking } from '@/contexts/BookingContext';
import { patientInfoStepSchema, type PatientInfoStepValues } from '@/utils/bookingValidation';
import { cn } from '@/utils/cn';
import type { AppointmentType, ConsultationType, Gender } from '@/types/appointment';

const APPOINTMENT_TYPES: AppointmentType[] = [
  'Initial Consultation',
  'Follow-up',
  'Second Opinion',
  'Screening',
];

const CONSULTATION_TYPES: ConsultationType[] = [
  'In-Person',
  'Video Consultation',
];

const GENDERS: Gender[] = [
  'Male',
  'Female',
  'Other',
  'Prefer not to say',
];

export function PatientDetailsForm() {
  const { state, updateFormData, markStepComplete, goToNextStep, goToPreviousStep } = useBooking();
  const { formData } = state;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PatientInfoStepValues>({
    resolver: zodResolver(patientInfoStepSchema),
    defaultValues: {
      patientName: formData.patientName || '',
      mobileNumber: formData.mobileNumber || '',
      email: formData.email || '',
      age: formData.age,
      gender: formData.gender,
      appointmentType: formData.appointmentType || 'Initial Consultation',
      consultationType: formData.consultationType || 'In-Person',
      symptoms: formData.symptoms || '',
      notes: formData.notes || '',
      privacyConsent: formData.privacyConsent || false,
    },
  });

  const onSubmit = (data: PatientInfoStepValues) => {
    updateFormData(data);
    markStepComplete('patient-info');
    goToNextStep();
  };

  if (!formData.doctorId || !formData.appointmentDate || !formData.appointmentTime) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-center">
        <Info className="mx-auto h-8 w-8 text-amber-600" aria-hidden="true" />
        <p className="mt-3 text-sm text-amber-900">
          Please complete the previous steps first
        </p>
      </div>
    );
  }

  const inputBase =
    'min-h-[44px] w-full rounded-lg border bg-soft-white px-3.5 py-2.5 text-sm text-navy transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-fluid-panel-h2 font-serif font-semibold leading-tight text-navy">
          Your Details
        </h2>
        <p className="text-fluid-body text-muted">
          Please provide your information for the appointment
        </p>
      </div>

      <div className="space-y-5 rounded-xl border border-border-subtle bg-white p-5 sm:p-6">
        {/* Patient Name */}
        <div>
          <label htmlFor="patientName" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-navy">
            <User className="h-4 w-4 text-teal-dark" aria-hidden="true" />
            <span>Full Name <span className="text-red-600">*</span></span>
          </label>
          <input
            id="patientName"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            {...register('patientName')}
            className={cn(
              inputBase,
              errors.patientName
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15'
            )}
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? 'patientName-error' : undefined}
          />
          {errors.patientName && (
            <p id="patientName-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.patientName.message}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="mobileNumber" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-navy">
            <Phone className="h-4 w-4 text-teal-dark" aria-hidden="true" />
            <span>Mobile Number <span className="text-red-600">*</span></span>
          </label>
          <input
            id="mobileNumber"
            type="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            {...register('mobileNumber')}
            className={cn(
              inputBase,
              errors.mobileNumber
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15'
            )}
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : undefined}
          />
          {errors.mobileNumber && (
            <p id="mobileNumber-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.mobileNumber.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-navy">
            <Mail className="h-4 w-4 text-teal-dark" aria-hidden="true" />
            <span>Email Address <span className="text-red-600">*</span></span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="your.email@example.com"
            {...register('email')}
            className={cn(
              inputBase,
              errors.email
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15'
            )}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Age and Gender */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="age" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-navy">
              <Calendar className="h-4 w-4 text-teal-dark" aria-hidden="true" />
              <span>Age <span className="text-xs font-normal text-muted">(Optional)</span></span>
            </label>
            <input
              id="age"
              type="number"
              min="0"
              max="120"
              placeholder="Your age"
              {...register('age', { valueAsNumber: true })}
              className={cn(
                inputBase,
                errors.age
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-border-subtle focus:border-teal focus:ring-teal/15'
              )}
              aria-invalid={Boolean(errors.age)}
              aria-describedby={errors.age ? 'age-error' : undefined}
            />
            {errors.age && (
              <p id="age-error" role="alert" className="mt-1.5 text-xs text-red-700">
                {errors.age.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="gender" className="mb-1.5 block text-sm font-medium text-navy">
              Gender <span className="text-xs font-normal text-muted">(Optional)</span>
            </label>
            <select
              id="gender"
              {...register('gender')}
              className={cn(inputBase, 'border-border-subtle focus:border-teal focus:ring-teal/15')}
            >
              <option value="">Select gender</option>
              {GENDERS.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Appointment Type and Consultation Type */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="appointmentType" className="mb-1.5 block text-sm font-medium text-navy">
              Appointment Type <span className="text-red-600">*</span>
            </label>
            <select
              id="appointmentType"
              {...register('appointmentType')}
              className={cn(
                inputBase,
                errors.appointmentType
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-border-subtle focus:border-teal focus:ring-teal/15'
              )}
              aria-invalid={Boolean(errors.appointmentType)}
            >
              {APPOINTMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="consultationType" className="mb-1.5 block text-sm font-medium text-navy">
              Consultation Type <span className="text-red-600">*</span>
            </label>
            <select
              id="consultationType"
              {...register('consultationType')}
              className={cn(
                inputBase,
                errors.consultationType
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-border-subtle focus:border-teal focus:ring-teal/15'
              )}
              aria-invalid={Boolean(errors.consultationType)}
            >
              {CONSULTATION_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Symptoms */}
        <div>
          <label htmlFor="symptoms" className="mb-1.5 block text-sm font-medium text-navy">
            Reason for Consultation <span className="text-red-600">*</span>
          </label>
          <textarea
            id="symptoms"
            rows={4}
            placeholder="Please describe your symptoms or reason for consultation..."
            {...register('symptoms')}
            className={cn(
              'w-full rounded-lg border bg-soft-white px-3.5 py-2.5 text-sm text-navy transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2',
              errors.symptoms
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15'
            )}
            aria-invalid={Boolean(errors.symptoms)}
            aria-describedby={errors.symptoms ? 'symptoms-error' : undefined}
          />
          {errors.symptoms && (
            <p id="symptoms-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.symptoms.message}
            </p>
          )}
        </div>

        {/* Additional Notes */}
        <div>
          <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-navy">
            Additional Notes <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <textarea
            id="notes"
            rows={2}
            placeholder="Any additional information you'd like to share..."
            {...register('notes')}
            className={cn(
              'w-full rounded-lg border bg-soft-white px-3.5 py-2.5 text-sm text-navy transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2',
              errors.notes
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15'
            )}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? 'notes-error' : undefined}
          />
          {errors.notes && (
            <p id="notes-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.notes.message}
            </p>
          )}
        </div>

        {/* Privacy Consent */}
        <div>
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border-subtle bg-soft-white p-4 text-xs leading-relaxed text-ink">
            <input
              type="checkbox"
              {...register('privacyConsent')}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-subtle text-teal focus:ring-teal"
              aria-invalid={Boolean(errors.privacyConsent)}
            />
            <span>
              I consent to Renatus Cancer Centre contacting me regarding this appointment and understand
              that the selected time slot requires confirmation from the reception desk. <span className="text-red-600">*</span>
            </span>
          </label>
          {errors.privacyConsent && (
            <p role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.privacyConsent.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <button
          type="button"
          onClick={goToPreviousStep}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle px-5 py-2.5 text-sm font-medium text-navy hover:bg-soft-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-teal sm:px-6"
        >
          <span>Review Appointment</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
