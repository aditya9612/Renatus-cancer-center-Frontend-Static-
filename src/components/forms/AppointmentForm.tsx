import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { DemoBadge } from '@/components/common/DemoBadge';
import { DEMO_DOCTORS } from '@/data/doctors';
import { HOSPITAL_INFO } from '@/data/hospital';
import { TREATMENTS } from '@/data/treatments';
import { submitAppointmentRequestDemo } from '@/services/mockBookingService';
import type { AppointmentSubmissionResult } from '@/types';
import {
  appointmentFormSchema,
  getMaxBookingIsoDate,
  getTodayIsoDate,
} from '@/utils/validators';
import type { AppointmentFormValues } from '@/utils/validators';

interface AppointmentFormProps {
  initialDepartment?: string;
  initialDoctor?: string;
  initialDate?: string;
}

const TIME_WINDOWS = [
  'Morning (09:30 AM – 12:30 PM)',
  'Afternoon (01:30 PM – 04:00 PM)',
  'Late Afternoon (04:00 PM – 06:30 PM)',
];

export function AppointmentForm({
  initialDepartment = '',
  initialDoctor = '',
  initialDate = '',
}: AppointmentFormProps) {
  const [submissionResult, setSubmissionResult] =
    useState<AppointmentSubmissionResult | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const maxIso = useMemo(() => getMaxBookingIsoDate(), []);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      patientName: '',
      mobileNumber: '',
      email: '',
      preferredDepartment: initialDepartment,
      preferredDoctor: initialDoctor || 'Any Available Specialist',
      preferredDate: initialDate,
      preferredTime: TIME_WINDOWS[0],
      message: '',
      privacyConsent: false,
    },
  });

  const selectedDepartment = useWatch({ control, name: 'preferredDepartment' });

  useEffect(() => {
    if (initialDepartment) setValue('preferredDepartment', initialDepartment);
    if (initialDoctor) setValue('preferredDoctor', initialDoctor);
    if (initialDate) setValue('preferredDate', initialDate);
  }, [initialDepartment, initialDoctor, initialDate, setValue]);

  const matchingDoctors = useMemo(() => {
    if (!selectedDepartment) return DEMO_DOCTORS;
    const lower = selectedDepartment.toLowerCase();
    if (lower.includes('breast')) {
      return DEMO_DOCTORS.filter(
        (d) =>
          d.specialisation === 'Breast Surgeons' ||
          d.specialisation === 'Medical Oncologists',
      );
    }
    if (lower.includes('nutrition')) {
      return DEMO_DOCTORS.filter((d) => d.specialisation === 'Nutritionists');
    }
    if (lower.includes('medical oncology') || lower.includes('prevention')) {
      return DEMO_DOCTORS.filter((d) => d.specialisation === 'Medical Oncologists');
    }
    return DEMO_DOCTORS;
  }, [selectedDepartment]);

  const onSubmit = async (values: AppointmentFormValues) => {
    setServerError(null);
    try {
      const result = await submitAppointmentRequestDemo(values);
      setSubmissionResult(result);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Unable to submit preview request. Please try again.',
      );
    }
  };

  if (submissionResult) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal/30 bg-white p-7 shadow-sm sm:p-9"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 text-teal">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <DemoBadge label="Frontend Preview — Not Sent to Hospital" />
        </div>

        <h3 className="mt-5 font-serif text-2xl font-semibold text-navy sm:text-3xl">
          Demo Request Recorded Locally
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Reference Code:{' '}
          <span className="font-semibold text-navy">{submissionResult.referenceId}</span> ·{' '}
          {submissionResult.submittedAt}
        </p>

        <div className="mt-5 rounded-xl border border-gold/40 bg-gold/10 p-4 text-xs leading-relaxed text-navy">
          <strong className="font-semibold">Important Notice:</strong> This website is in its
          frontend-only demonstration phase. Your request has <strong>not</strong> been sent to
          Renatus Cancer Centre and no clinical appointment has been confirmed. To schedule an
          actual visit in Pune, please call reception directly on{' '}
          <a href={HOSPITAL_INFO.phoneHref} className="font-semibold underline">
            {HOSPITAL_INFO.phoneDisplay}
          </a>{' '}
          or email{' '}
          <a href={HOSPITAL_INFO.emailHref} className="font-semibold underline">
            {HOSPITAL_INFO.email}
          </a>
          .
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl bg-soft-white p-5 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-muted">Patient Name</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {submissionResult.payload.patientName}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Department</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {submissionResult.payload.preferredDepartment}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Preferred Specialist</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {submissionResult.payload.preferredDoctor}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Requested Date & Window</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {submissionResult.payload.preferredDate} · {submissionResult.payload.preferredTime}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmissionResult(null);
              reset();
            }}
            className="rounded-lg bg-navy px-5 py-2.5 text-xs font-medium text-white transition hover:bg-teal"
          >
            Submit Another Demo Request
          </button>
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-navy/20 px-5 py-2.5 text-xs font-medium text-navy transition hover:bg-soft-white"
          >
            <Phone className="h-3.5 w-3.5 text-teal" />
            <span>Call Hospital Reception ({HOSPITAL_INFO.phoneDisplay})</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border-subtle bg-white p-6 editorial-shadow sm:p-9"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-5">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy">
            Request an Appointment
          </h3>
          <p className="mt-1 text-xs text-muted">
            Validated frontend preview form — does not transmit to live hospital scheduling.
          </p>
        </div>
        <DemoBadge label="Mock Submission Service" />
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="patientName" className="block text-xs font-medium text-navy">
            Patient Name <span className="text-teal">*</span>
          </label>
          <input
            id="patientName"
            type="text"
            placeholder="Full name"
            aria-invalid={Boolean(errors.patientName)}
            {...register('patientName')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.patientName && (
            <p className="mt-1 text-xs text-red-600">{errors.patientName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="mobileNumber" className="block text-xs font-medium text-navy">
            Mobile Number <span className="text-teal">*</span>
          </label>
          <input
            id="mobileNumber"
            type="tel"
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.mobileNumber)}
            {...register('mobileNumber')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs text-red-600">{errors.mobileNumber.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="block text-xs font-medium text-navy">
            Email Address <span className="text-teal">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredDepartment" className="block text-xs font-medium text-navy">
            Preferred Department <span className="text-teal">*</span>
          </label>
          <select
            id="preferredDepartment"
            aria-invalid={Boolean(errors.preferredDepartment)}
            {...register('preferredDepartment')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
          >
            <option value="">Select department</option>
            {TREATMENTS.map((tr) => (
              <option key={tr.id} value={tr.title}>
                {tr.title}
              </option>
            ))}
          </select>
          {errors.preferredDepartment && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredDepartment.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredDoctor" className="block text-xs font-medium text-navy">
            Preferred Doctor <span className="text-teal">*</span>
          </label>
          <select
            id="preferredDoctor"
            aria-invalid={Boolean(errors.preferredDoctor)}
            {...register('preferredDoctor')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
          >
            <option value="Any Available Specialist">Any Available Specialist</option>
            {matchingDoctors.map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name}
              </option>
            ))}
          </select>
          {errors.preferredDoctor && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredDoctor.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredDate" className="block text-xs font-medium text-navy">
            Preferred Date <span className="text-teal">*</span>
          </label>
          <div className="relative mt-1.5">
            <input
              id="preferredDate"
              type="date"
              min={todayIso}
              max={maxIso}
              aria-invalid={Boolean(errors.preferredDate)}
              {...register('preferredDate')}
              className="w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
            />
          </div>
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredTime" className="block text-xs font-medium text-navy">
            Preferred Time <span className="text-teal">*</span>
          </label>
          <select
            id="preferredTime"
            aria-invalid={Boolean(errors.preferredTime)}
            {...register('preferredTime')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
          >
            {TIME_WINDOWS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredTime.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-xs font-medium text-navy">
            Clinical Note / Questions (Optional)
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder="Share brief non-urgent context (e.g., second opinion, prior scans available)."
            {...register('message')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border-subtle bg-soft-white p-3.5 text-xs leading-relaxed text-ink">
            <input
              type="checkbox"
              {...register('privacyConsent')}
              className="mt-0.5 h-4 w-4 rounded border-border-subtle text-teal focus:ring-teal"
            />
            <span>
              I understand this form runs in <strong>frontend demonstration mode</strong> and does
              not send data to Renatus Cancer Centre or confirm an actual medical appointment.
            </span>
          </label>
          {errors.privacyConsent && (
            <p className="mt-1.5 text-xs text-red-600">{errors.privacyConsent.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-[11px] text-muted">
          <ShieldAlert className="h-4 w-4 shrink-0 text-gold" />
          <span>For live bookings in Pune, call {HOSPITAL_INFO.phoneDisplay}.</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-teal disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Preview...</span>
            </>
          ) : (
            <>
              <Calendar className="h-4 w-4 text-gold" />
              <span>Submit Demo Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
