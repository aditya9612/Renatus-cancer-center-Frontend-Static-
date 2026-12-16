import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { ENV } from '@/config/environment';
import { getDoctorsForDepartment } from '@/data/doctors';
import { HOSPITAL_INFO, OPD_SCHEDULE_POLICY } from '@/data/hospital';
import { DEPARTMENT_BOOKING_CONFIGS, normalizeBookingDepartment } from '@/data/specialties';
import { submitAppointmentRequest } from '@/services/api/appointment.service';
import type { AppointmentSubmissionResponse } from '@/services/api/types';
import { cn } from '@/utils/cn';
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

export function AppointmentForm({
  initialDepartment = '',
  initialDoctor = '',
  initialDate = '',
}: AppointmentFormProps) {
  const [submissionResult, setSubmissionResult] =
    useState<AppointmentSubmissionResponse | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const maxIso = useMemo(() => getMaxBookingIsoDate(), []);
  const resolvedInitialDepartment = useMemo(
    () => normalizeBookingDepartment(initialDepartment),
    [initialDepartment],
  );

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
      preferredDepartment: resolvedInitialDepartment,
      preferredDoctor: initialDoctor || 'Any Available Specialist',
      preferredDate: initialDate,
      preferredTime: OPD_SCHEDULE_POLICY.preferredTimeWindows[0],
      reasonForAppointment: '',
      privacyConsent: false,
    },
  });

  const selectedDepartment = useWatch({ control, name: 'preferredDepartment' });
  const selectedDoctor = useWatch({ control, name: 'preferredDoctor' });

  useEffect(() => {
    if (resolvedInitialDepartment) {
      setValue('preferredDepartment', resolvedInitialDepartment);
    }
    if (initialDoctor) {
      setValue('preferredDoctor', initialDoctor);
    }
    if (initialDate) {
      setValue('preferredDate', initialDate);
    }
  }, [resolvedInitialDepartment, initialDoctor, initialDate, setValue]);

  const matchingDoctors = useMemo(
    () => getDoctorsForDepartment(selectedDepartment ?? ''),
    [selectedDepartment],
  );

  useEffect(() => {
    if (!selectedDoctor || selectedDoctor === 'Any Available Specialist') return;
    const stillValid = matchingDoctors.some((doc) => doc.name === selectedDoctor);
    if (!stillValid) {
      setValue('preferredDoctor', 'Any Available Specialist');
    }
  }, [matchingDoctors, selectedDoctor, setValue]);

  const onSubmit = async (values: AppointmentFormValues) => {
    setServerError(null);
    try {
      const result = await submitAppointmentRequest({
        patientName: values.patientName,
        mobileNumber: values.mobileNumber,
        email: values.email,
        preferredDepartment: values.preferredDepartment,
        preferredDoctor: values.preferredDoctor || 'Any Available Specialist',
        preferredDate: values.preferredDate,
        preferredTime: values.preferredTime,
        reasonForAppointment: values.reasonForAppointment,
        privacyConsent: values.privacyConsent,
      });
      setSubmissionResult(result);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your request right now. Please call reception directly on 9403319191.',
      );
    }
  };

  if (submissionResult) {
    const isSubmittedOnline = submissionResult.submitted && submissionResult.mode === 'api';
    const summary = submissionResult.requestSummary;
    const whatsappHref = `${HOSPITAL_INFO.whatsappHref}?text=${encodeURIComponent(
      `Hello Renatus Cancer Centre, I would like to request an outpatient consultation for ${summary.preferredDepartment} (${summary.preferredDate}, ${summary.preferredTime}).`,
    )}`;

    return (
      <div
        role="status"
        className="renatus-filter-enter rounded-2xl border border-teal/35 bg-white p-7 editorial-shadow sm:p-9"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className={
              isSubmittedOnline
                ? 'inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 text-teal-dark'
                : 'inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-800'
            }
          >
            {isSubmittedOnline ? (
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Info className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <span className="rounded-full border border-border-subtle bg-soft-white px-3 py-1 text-xs font-medium text-navy">
            {isSubmittedOnline ? 'Request Received' : 'Frontend Preview · Not Transmitted Online'}
          </span>
        </div>

        <h3 className="mt-5 font-serif text-2xl font-semibold text-navy sm:text-3xl">
          {isSubmittedOnline
            ? 'Appointment Request Received'
            : 'Please Confirm Directly With Reception'}
        </h3>

        {isSubmittedOnline && submissionResult.referenceId && (
          <p className="mt-2 text-sm text-muted">
            Reference ID:{' '}
            <span className="font-semibold text-navy">{submissionResult.referenceId}</span>
            {submissionResult.submittedAt ? ` · ${submissionResult.submittedAt}` : ''}
          </p>
        )}

        <p
          className={
            isSubmittedOnline
              ? 'mt-4 rounded-xl border border-teal/25 bg-teal/5 p-4 text-xs leading-relaxed text-navy sm:text-sm'
              : 'mt-4 rounded-xl border border-amber-300/80 bg-amber-50/90 p-4 text-xs leading-relaxed text-navy sm:text-sm'
          }
        >
          {submissionResult.statusMessage}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-border-subtle bg-soft-white p-5 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-muted">Patient Name</dt>
            <dd className="mt-0.5 font-semibold text-navy">{summary.patientName}</dd>
          </div>
          <div>
            <dt className="text-muted">Department</dt>
            <dd className="mt-0.5 font-semibold text-navy">{summary.preferredDepartment}</dd>
          </div>
          <div>
            <dt className="text-muted">Preferred Specialist</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {summary.preferredDoctor || 'Any Available Specialist'}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Preferred Date &amp; Window</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {summary.preferredDate} · {summary.preferredTime}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-xs font-medium text-white hover:bg-teal"
          >
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Call Reception ({HOSPITAL_INFO.phoneDisplay})</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-teal px-5 py-2.5 text-xs font-medium text-white hover:bg-teal-dark"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Coordinate on WhatsApp</span>
          </a>
          <a
            href={HOSPITAL_INFO.emailHref}
            className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-medium text-navy hover:bg-soft-white"
          >
            <Mail className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
            <span>Email Reception</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmissionResult(null);
              if (isSubmittedOnline) {
                reset();
              }
            }}
            className="btn-press min-h-[42px] rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-medium text-muted hover:text-navy"
          >
            {isSubmittedOnline ? 'Book Another Request' : 'Edit Details'}
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 min-h-[44px] w-full min-w-0 rounded-lg border bg-soft-white px-3.5 py-2.5 text-sm text-navy transition-[border-color,background-color,box-shadow] duration-200 ease-out focus:bg-white focus:outline-none focus:ring-2';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow sm:p-9"
    >
      <div className="mb-6 border-b border-border-subtle pb-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
          Outpatient Consultation Request
        </span>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-navy">
          Request an Outpatient Appointment
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
          {OPD_SCHEDULE_POLICY.confirmationDisclaimer}
        </p>

        {!ENV.isAppointmentApiConfigured && (
          <div className="mt-4 flex flex-col gap-2 rounded-xl border border-teal/25 bg-soft-white p-3.5 text-xs leading-relaxed text-navy sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
              <span>
                <strong>Frontend Preview Form:</strong> Online booking submission is awaiting backend
                API connection. You can prepare your request below or contact reception directly.
              </span>
            </div>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-teal-dark underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="patientName" className="block text-xs font-medium text-navy">
            Patient Name <span className="text-teal-dark">*</span>
          </label>
          <input
            id="patientName"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? 'patientName-error' : undefined}
            {...register('patientName')}
            className={cn(
              inputBase,
              errors.patientName
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.patientName && (
            <p id="patientName-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.patientName.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="mobileNumber" className="block text-xs font-medium text-navy">
            Mobile Number <span className="text-teal-dark">*</span>
          </label>
          <input
            id="mobileNumber"
            type="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : undefined}
            {...register('mobileNumber')}
            className={cn(
              inputBase,
              errors.mobileNumber
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.mobileNumber && (
            <p id="mobileNumber-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.mobileNumber.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="block text-xs font-medium text-navy">
            Email Address <span className="text-teal-dark">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
            className={cn(
              inputBase,
              errors.email
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="preferredDepartment" className="block text-xs font-medium text-navy">
            Department / Specialty <span className="text-teal-dark">*</span>
          </label>
          <select
            id="preferredDepartment"
            aria-invalid={Boolean(errors.preferredDepartment)}
            aria-describedby={errors.preferredDepartment ? 'preferredDepartment-error' : undefined}
            {...register('preferredDepartment')}
            className={cn(
              inputBase,
              errors.preferredDepartment
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          >
            <option value="">Select department or specialty</option>
            {DEPARTMENT_BOOKING_CONFIGS.map((cfg) => (
              <option key={cfg.department} value={cfg.department}>
                {cfg.department}
              </option>
            ))}
          </select>
          {errors.preferredDepartment && (
            <p id="preferredDepartment-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.preferredDepartment.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="preferredDoctor" className="block text-xs font-medium text-navy">
            Preferred Doctor <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <select
            id="preferredDoctor"
            aria-invalid={Boolean(errors.preferredDoctor)}
            aria-describedby={
              selectedDepartment && matchingDoctors.length === 0
                ? 'preferredDoctor-hint'
                : undefined
            }
            {...register('preferredDoctor')}
            className={cn(inputBase, 'border-border-subtle focus:border-teal focus:ring-teal/15')}
          >
            <option value="Any Available Specialist">Any Available Specialist</option>
            {matchingDoctors.map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name}
              </option>
            ))}
          </select>
          {selectedDepartment && matchingDoctors.length === 0 && (
            <p id="preferredDoctor-hint" className="mt-1 text-[11px] leading-relaxed text-muted">
              Individual specialist profiles for {selectedDepartment} are coordinated by reception
              upon confirmation.
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="preferredDate" className="block text-xs font-medium text-navy">
            Preferred Date <span className="text-teal-dark">*</span>
          </label>
          <input
            id="preferredDate"
            type="date"
            min={todayIso}
            max={maxIso}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
            {...register('preferredDate')}
            className={cn(
              inputBase,
              errors.preferredDate
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.preferredDate && (
            <p id="preferredDate-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="preferredTime" className="block text-xs font-medium text-navy">
            Preferred Time Window <span className="text-teal-dark">*</span>
          </label>
          <select
            id="preferredTime"
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby="preferredTime-hint"
            {...register('preferredTime')}
            className={cn(inputBase, 'border-border-subtle focus:border-teal focus:ring-teal/15')}
          >
            {OPD_SCHEDULE_POLICY.preferredTimeWindows.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          <p id="preferredTime-hint" className="mt-1 text-[11px] text-muted">
            Preference only — reception confirms exact OPD slot timing.
          </p>
          {errors.preferredTime && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.preferredTime.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reasonForAppointment" className="block text-xs font-medium text-navy">
            Reason for Appointment <span className="text-teal-dark">*</span>
          </label>
          <textarea
            id="reasonForAppointment"
            rows={3}
            placeholder="Briefly mention consultation purpose (e.g., initial evaluation, second opinion, follow-up, supportive nutrition/counselling)."
            aria-invalid={Boolean(errors.reasonForAppointment)}
            aria-describedby={errors.reasonForAppointment ? 'reasonForAppointment-error' : undefined}
            {...register('reasonForAppointment')}
            className={cn(
              'mt-1.5 w-full rounded-lg border bg-soft-white px-3.5 py-2.5 text-sm text-navy transition-[border-color,background-color,box-shadow] duration-200 ease-out focus:bg-white focus:outline-none focus:ring-2',
              errors.reasonForAppointment
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.reasonForAppointment && (
            <p id="reasonForAppointment-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.reasonForAppointment.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border-subtle bg-soft-white p-3.5 text-xs leading-relaxed text-ink">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.privacyConsent)}
              {...register('privacyConsent')}
              className="mt-0.5 h-4 w-4 rounded border-border-subtle text-teal focus:ring-teal"
            />
            <span>
              I understand that online requests require reception confirmation of OPD slot
              availability, are not for medical emergencies, and I consent to Renatus Cancer Centre
              contacting me regarding this consultation.
            </span>
          </label>
          {errors.privacyConsent && (
            <p role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.privacyConsent.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Prefer speaking directly? Call{' '}
          <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-navy underline">
            {HOSPITAL_INFO.phoneDisplay}
          </a>
          .
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-medium text-white shadow-sm hover:-translate-y-0.5 hover:bg-teal hover:shadow-md disabled:cursor-not-allowed disabled:opacity-65 sm:px-6"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Processing Request...</span>
            </>
          ) : (
            <>
              <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>
                {ENV.isAppointmentApiConfigured
                  ? 'Submit Appointment Request'
                  : 'Prepare Appointment Request'}
              </span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
