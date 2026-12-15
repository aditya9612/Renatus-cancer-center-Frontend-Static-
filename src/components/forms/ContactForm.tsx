import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { DemoBadge } from '@/components/common/DemoBadge';
import { HOSPITAL_INFO } from '@/data/hospital';
import { submitContactInquiryDemo } from '@/services/mockBookingService';
import type { ContactSubmissionResult } from '@/types';
import { contactFormSchema } from '@/utils/validators';
import type { ContactFormValues } from '@/utils/validators';

export function ContactForm() {
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);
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
      const response = await submitContactInquiryDemo(data);
      setResult(response);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to process preview inquiry.');
    }
  };

  if (result) {
    return (
      <div role="status" className="rounded-2xl border border-teal/30 bg-white p-7 editorial-shadow">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CheckCircle2 className="h-8 w-8 text-teal" />
          <DemoBadge label="Demo Contact Preview" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
          Preview Inquiry Saved Locally
        </h3>
        <p className="mt-2 text-xs text-muted">
          Demo Reference: <strong className="text-navy">{result.referenceId}</strong> ·{' '}
          {result.submittedAt}
        </p>
        <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 p-3.5 text-xs leading-relaxed text-navy">
          No email or message was actually sent to Renatus Cancer Centre. For genuine inquiries,
          please call{' '}
          <a href={HOSPITAL_INFO.phoneHref} className="font-semibold underline">
            {HOSPITAL_INFO.phoneDisplay}
          </a>{' '}
          or write directly to{' '}
          <a href={HOSPITAL_INFO.emailHref} className="font-semibold underline">
            {HOSPITAL_INFO.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setResult(null);
            reset();
          }}
          className="mt-5 rounded-lg bg-navy px-5 py-2.5 text-xs font-medium text-white transition hover:bg-teal"
        >
          Send Another Demo Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border-subtle bg-white p-6 editorial-shadow sm:p-8"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
        <h3 className="font-serif text-2xl font-semibold text-navy">Send a Message</h3>
        <DemoBadge label="Frontend Preview Form" />
      </div>

      {errorMsg && (
        <div role="alert" className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-fullName" className="block text-xs font-medium text-navy">
            Your Name <span className="text-teal">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            placeholder="Full name"
            {...register('fullName')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-medium text-navy">
            Phone Number <span className="text-teal">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="10-digit mobile number"
            {...register('phone')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className="block text-xs font-medium text-navy">
            Email Address <span className="text-teal">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            {...register('email')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className="block text-xs font-medium text-navy">
            Subject <span className="text-teal">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder="e.g., Inquiry regarding Breast Cancer Consultation"
            {...register('subject')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-xs font-medium text-navy">
            Message <span className="text-teal">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="How can our care desk assist you?"
            {...register('message')}
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-soft-white px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none"
          />
          {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted">
            <input
              type="checkbox"
              {...register('consent')}
              className="mt-0.5 h-4 w-4 rounded border-border-subtle text-teal"
            />
            <span>
              I acknowledge this is a frontend-only inquiry preview and not connected to hospital
              reception systems.
            </span>
          </label>
          {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent.message}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-shimmer mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white transition hover:bg-teal disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending Preview...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-gold" />
            <span>Submit Inquiry (Demo)</span>
          </>
        )}
      </button>
    </form>
  );
}
