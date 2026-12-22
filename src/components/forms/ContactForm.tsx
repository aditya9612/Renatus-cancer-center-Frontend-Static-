import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ENV } from '@/config/environment';
import { HOSPITAL_INFO } from '@/data/hospital';
import { submitContactInquiry } from '@/services/api/contact.service';
import type { ContactSubmissionResponse } from '@/services/api/types';
import { cn } from '@/utils/cn';
import { contactFormSchema } from '@/utils/validators';
import type { ContactFormValues } from '@/utils/validators';

export function ContactForm() {
  const [result, setResult] = useState<ContactSubmissionResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
      consent: false,
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setErrorMsg(null);
    try {
      const response = await submitContactInquiry(data);
      setResult(response);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to send your inquiry right now. Please call 9403319191.',
      );
    }
  };

  if (result) {
    const isSubmittedOnline = result.submitted && result.mode === 'api';
    const summary = result.requestSummary;
    const whatsappHref = `${HOSPITAL_INFO.whatsappHref}?text=${encodeURIComponent(
      `Hello Renatus Cancer Centre, I have an inquiry regarding: ${summary.subject}`,
    )}`;

    return (
      <div
        role="status"
        className="renatus-filter-enter rounded-2xl border border-teal/35 bg-white p-7 editorial-shadow sm:p-9"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          {isSubmittedOnline ? (
            <CheckCircle2 className="h-8 w-8 text-teal-dark" aria-hidden="true" />
          ) : (
            <Info className="h-8 w-8 text-amber-700" aria-hidden="true" />
          )}
          <span className="rounded-full border border-border-subtle bg-soft-white px-3 py-1 text-xs font-medium text-navy">
            {isSubmittedOnline ? 'Inquiry Sent' : 'Frontend Preview · Not Transmitted Online'}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
          {isSubmittedOnline
            ? 'Inquiry Received by Care Desk'
            : 'Reach Reception Directly to Complete Your Inquiry'}
        </h3>

        {isSubmittedOnline && result.referenceId && (
          <p className="mt-2 text-xs text-muted">
            Reference: <strong className="text-navy">{result.referenceId}</strong>
            {result.submittedAt ? ` · ${result.submittedAt}` : ''}
          </p>
        )}

        <p
          className={
            isSubmittedOnline
              ? 'mt-4 rounded-xl border border-teal/25 bg-teal/5 p-3.5 text-xs leading-relaxed text-navy'
              : 'mt-4 rounded-xl border border-amber-300/80 bg-amber-50/90 p-3.5 text-xs leading-relaxed text-navy'
          }
        >
          {result.statusMessage}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-xs font-medium text-white hover:bg-teal"
          >
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-xs font-medium text-white hover:bg-teal-dark"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp Care Line</span>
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
              setResult(null);
              if (isSubmittedOnline) reset();
            }}
            className="btn-press min-h-[42px] rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-medium text-muted hover:text-navy"
          >
            {isSubmittedOnline ? 'Send Another Inquiry' : 'Edit Message'}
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
      className="rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow sm:p-8 lg:p-9"
    >
      <div className="mb-5 border-b border-border-subtle pb-4 sm:mb-6 sm:pb-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
          Patient &amp; Caregiver Support
        </span>
        <h3 className="text-fluid-panel-h2 mt-1 font-serif font-semibold text-navy">Send a Message</h3>
        {!ENV.isContactApiConfigured && (
          <p className="mt-2.5 flex items-start gap-2 rounded-xl border border-border-subtle bg-soft-white p-3 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
            <span>
              Frontend preview mode: online inquiry transmission is pending backend connection. For
              immediate assistance, call{' '}
              <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-navy underline">
                {HOSPITAL_INFO.phoneDisplay}
              </a>
              .
            </span>
          </p>
        )}
      </div>

      {errorMsg && (
        <div role="alert" className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 p-3.5 text-xs text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="contact-fullName" className="block text-[13px] font-medium text-navy">
            Your Name <span className="text-teal-dark">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
            {...register('fullName')}
            className={cn(
              inputBase,
              errors.fullName
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.fullName && (
            <p id="contact-fullName-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="contact-phone" className="block text-[13px] font-medium text-navy">
            Mobile Number <span className="text-teal-dark">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            {...register('phone')}
            className={cn(
              inputBase,
              errors.phone
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.phone && (
            <p id="contact-phone-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className="block text-[13px] font-medium text-navy">
            Email Address <span className="text-teal-dark">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            {...register('email')}
            className={cn(
              inputBase,
              errors.email
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className="block text-[13px] font-medium text-navy">
            Subject <span className="text-teal-dark">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder="e.g., Inquiry regarding Breast Cancer Consultation"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            {...register('subject')}
            className={cn(
              inputBase,
              errors.subject
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.subject && (
            <p id="contact-subject-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-[13px] font-medium text-navy">
            Message <span className="text-teal-dark">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="How can our care desk assist you?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            {...register('message')}
            className={cn(
              'mt-1.5 w-full rounded-lg border bg-soft-white px-3.5 py-2.5 text-sm text-navy transition-[border-color,background-color,box-shadow] duration-200 ease-out focus:bg-white focus:outline-none focus:ring-2',
              errors.message
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-border-subtle focus:border-teal focus:ring-teal/15',
            )}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1 text-xs text-red-700">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border-subtle bg-soft-white p-3.5 text-xs leading-relaxed text-ink">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.consent)}
              {...register('consent')}
              className="mt-0.5 h-4 w-4 rounded border-border-subtle text-teal focus:ring-teal"
            />
            <span>
              I understand this form is not for medical emergencies and consent to Renatus Cancer
              Centre responding to my inquiry.
            </span>
          </label>
          {errors.consent && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {errors.consent.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-press group mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white hover:-translate-y-0.5 hover:bg-teal hover:shadow-md disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Preparing Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            <span>
              {ENV.isContactApiConfigured ? 'Send Inquiry' : 'Prepare Inquiry'}
            </span>
          </>
        )}
      </button>
    </form>
  );
}
