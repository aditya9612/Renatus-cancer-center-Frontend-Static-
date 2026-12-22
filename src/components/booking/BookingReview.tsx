import { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Stethoscope,
  FileText,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Edit2
} from 'lucide-react';
import { useBooking } from '@/contexts/BookingContext';
import { formatDisplayDate } from '@/utils/timeSlots';
import { cn } from '@/utils/cn';
import type { BookingStep } from '@/types/appointment';

export function BookingReview() {
  const { state, goToPreviousStep, setCurrentStep } = useBooking();
  const { formData } = state;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEditStep = (step: BookingStep) => {
    setCurrentStep(step);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);

    // Simulate API submission
    // In production, this would call the actual API service
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Mock successful submission
      setIsSuccess(true);
    } catch (err) {
      setError('Failed to submit appointment request. Please try again or contact reception.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-teal/35 bg-white p-8 text-center editorial-shadow">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/10">
            <CheckCircle2 className="h-8 w-8 text-teal" aria-hidden="true" />
          </div>
          
          <h2 className="text-fluid-panel-h2 mt-5 font-serif font-semibold leading-tight text-navy">
            Appointment Request Submitted
          </h2>
          
          <p className="text-fluid-body mx-auto mt-3 max-w-md leading-relaxed text-muted">
            Your appointment request has been received. Our reception team will contact you shortly 
            to confirm the exact time slot based on doctor availability.
          </p>

          <div className="mt-6 rounded-xl border border-border-subtle bg-soft-white p-5 text-left">
            <h3 className="mb-3 text-sm font-semibold text-navy">Appointment Summary</h3>
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">Department:</dt>
                <dd className="text-right font-medium text-navy">{formData.department}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">Doctor:</dt>
                <dd className="text-right font-medium text-navy">{formData.doctorName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">Date:</dt>
                <dd className="text-right font-medium text-navy">
                  {formData.appointmentDate && formatDisplayDate(formData.appointmentDate)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">Time:</dt>
                <dd className="text-right font-medium text-navy">{formData.appointmentTime}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="tel:+919403319191"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-teal"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Reception (9403319191)</span>
            </a>
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-subtle px-6 py-3 text-sm font-medium text-navy hover:bg-soft-white"
            >
              <span>Return to Home</span>
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-muted">
          Reference: FRONTEND-PREVIEW · This is a frontend prototype. 
          In production, you will receive a unique booking reference ID.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-fluid-panel-h2 font-serif font-semibold leading-tight text-navy">
          Review Your Appointment
        </h2>
        <p className="text-fluid-body text-muted">
          Please review all details before submitting your appointment request
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-4">
        {/* Department & Doctor */}
        <div className="rounded-xl border border-border-subtle bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold text-navy">
              <Stethoscope className="h-5 w-5 text-teal-dark" aria-hidden="true" />
              <span>Department & Doctor</span>
            </h3>
            <button
              type="button"
              onClick={() => handleEditStep('department')}
              className="flex items-center gap-1 text-xs font-medium text-teal-dark hover:text-teal"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">Department:</dt>
              <dd className="text-right font-medium text-navy">{formData.department}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">Doctor:</dt>
              <dd className="text-right font-medium text-navy">{formData.doctorName}</dd>
            </div>
          </dl>
        </div>

        {/* Date & Time */}
        <div className="rounded-xl border border-border-subtle bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold text-navy">
              <Calendar className="h-5 w-5 text-teal-dark" aria-hidden="true" />
              <span>Date & Time</span>
            </h3>
            <button
              type="button"
              onClick={() => handleEditStep('date')}
              className="flex items-center gap-1 text-xs font-medium text-teal-dark hover:text-teal"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">Date:</dt>
              <dd className="text-right font-medium text-navy">
                {formData.appointmentDate && formatDisplayDate(formData.appointmentDate)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="shrink-0 text-muted">Time:</dt>
              <dd className="flex items-center gap-1.5 font-medium text-navy">
                <Clock className="h-4 w-4 text-teal-dark" aria-hidden="true" />
                <span>{formData.appointmentTime}</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Patient Details */}
        <div className="rounded-xl border border-border-subtle bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold text-navy">
              <User className="h-5 w-5 text-teal-dark" aria-hidden="true" />
              <span>Your Details</span>
            </h3>
            <button
              type="button"
              onClick={() => handleEditStep('patient-info')}
              className="flex items-center gap-1 text-xs font-medium text-teal-dark hover:text-teal"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">Name:</dt>
              <dd className="text-right font-medium text-navy">{formData.patientName}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="shrink-0 text-muted">Mobile:</dt>
              <dd className="flex items-center gap-1.5 font-medium text-navy">
                <Phone className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                <span>{formData.mobileNumber}</span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="shrink-0 text-muted">Email:</dt>
              <dd className="flex min-w-0 items-center gap-1.5 break-all text-right font-medium text-navy">
                <Mail className="h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
                <span>{formData.email}</span>
              </dd>
            </div>
            {formData.age && (
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">Age:</dt>
                <dd className="text-right font-medium text-navy">{formData.age} years</dd>
              </div>
            )}
            {formData.gender && (
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">Gender:</dt>
                <dd className="text-right font-medium text-navy">{formData.gender}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Consultation Details */}
        <div className="rounded-xl border border-border-subtle bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold text-navy">
              <FileText className="h-5 w-5 text-teal-dark" aria-hidden="true" />
              <span>Consultation Details</span>
            </h3>
            <button
              type="button"
              onClick={() => handleEditStep('patient-info')}
              className="flex items-center gap-1 text-xs font-medium text-teal-dark hover:text-teal"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">Appointment Type:</dt>
              <dd className="text-right font-medium text-navy">{formData.appointmentType}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">Consultation Type:</dt>
              <dd className="text-right font-medium text-navy">{formData.consultationType}</dd>
            </div>
            <div className="pt-2 border-t border-border-subtle">
              <dt className="mb-1.5 text-xs font-medium text-muted">Reason for Consultation:</dt>
              <dd className="text-sm leading-relaxed text-navy">{formData.symptoms}</dd>
            </div>
            {formData.notes && (
              <div className="pt-2 border-t border-border-subtle">
                <dt className="mb-1.5 text-xs font-medium text-muted">Additional Notes:</dt>
                <dd className="text-sm leading-relaxed text-navy">{formData.notes}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div className="rounded-lg border border-teal/25 bg-teal/5 p-4 text-xs leading-relaxed text-navy">
        <p>
          <strong>Important:</strong> This appointment request requires confirmation from our reception desk. 
          You will be contacted shortly on your provided mobile number to confirm the final appointment slot.
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <button
          type="button"
          onClick={goToPreviousStep}
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-lg border border-border-subtle px-5 py-2.5 text-sm font-medium text-navy hover:bg-soft-white disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all',
            'disabled:cursor-not-allowed disabled:opacity-70',
            'bg-navy text-white hover:bg-teal hover:shadow-lg'
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Submit Appointment Request</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
