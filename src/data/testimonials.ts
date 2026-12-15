import type { PatientTestimonialItem } from '@/types';

export const TESTIMONIALS_SECTION_COPY = {
  eyebrow: 'PATIENT STORIES & EXPERIENCES',
  headingLine1: 'Every Journey Has a Story.',
  headingLine2: 'Every Story Inspires Hope.',
  description:
    'Behind every treatment journey is a story of courage, care and hope. Discover the experiences of patients and families at Renatus Cancer Centre.',
} as const;

const DEFAULT_STORY_FALLBACK_MEDIA = {
  src: '/images/facility-reception.jpg',
  alt: 'Calm, welcoming sanctuary interior at Renatus Cancer Centre',
  kind: 'story' as const,
};

/**
 * Approved patient & family feedback published on Renatus Cancer Centre.
 * Governance metadata (`consentStatus`, `publicationStatus`, `hasPhotoConsent`,
 * `hasTreatmentCategoryConsent`) is enforced by `getPublishedTestimonials` prior
 * to public presentation.
 */
export const PATIENT_TESTIMONIALS: PatientTestimonialItem[] = [
  {
    id: 'renatus-testimonial-megha-naik',
    storyLabel: 'PATIENT STORY',
    headline: 'Professional, kind, and attentive care in a calm, well-organised hospital.',
    quote:
      'The doctor and nurses are very professional, kind, and attentive. The hospital was clean, well-organized, and efficient. Even the prices at the pharmacy is affordable. Highly recommended for anyone seeking quality healthcare.',
    patientName: 'Megha Naik',
    authorRole: 'Patient Experience · Renatus Cancer Centre',
    isAnonymous: false,
    hasTreatmentCategoryConsent: false,
    isVerifiedStory: false,
    media: {
      src: '/images/services/service-onco-nursing.jpg',
      alt: 'Compassionate oncology nurse attending attentively to a patient inside a calm, well-organised suite at Renatus Cancer Centre',
      kind: 'story',
      focalPointClass: 'object-[50%_28%]',
    },
    consentStatus: 'approved',
    publicationStatus: 'published',
    hasPhotoConsent: false,
  },
  {
    id: 'renatus-testimonial-hima-prasanth',
    storyLabel: 'PATIENT STORY',
    headline: 'Approachable, cordial guidance and attentive care for our 90-year-old father-in-law.',
    quote:
      'One of the best oncologists. He treated my father-in-law who is 90 years old and the treatment was very effective. Dr Vora explains all aspects of treatment and is always approachable and cordial.',
    patientName: 'Hima Prasanth',
    authorRole: 'Family Caregiver · Renatus Cancer Centre',
    isAnonymous: false,
    treatmentCategory: 'Medical Oncology',
    hasTreatmentCategoryConsent: true,
    isVerifiedStory: false,
    media: {
      src: '/images/hero-consultation.jpg',
      alt: 'Senior medical oncologist speaking calmly and clearly with a patient and family member in a private consultation room',
      kind: 'story',
      focalPointClass: 'object-[50%_35%]',
    },
    consentStatus: 'approved',
    publicationStatus: 'published',
    hasPhotoConsent: false,
  },
];

/**
 * Development-only layout preview dataset.
 * Never published as real patient feedback and strictly isolated from production rendering
 * whenever real approved feedback is available.
 */
const DEV_SAMPLE_TESTIMONIALS: PatientTestimonialItem[] = [
  {
    id: 'dev-sample-anonymous-layout',
    storyLabel: 'PATIENT STORY',
    headline: 'Unhurried clarity and compassionate support from the very first conversation.',
    quote:
      'Sample layout preview illustrating how an approved anonymous patient perspective appears when consent is managed outside the public presentation.',
    anonymousLabel: 'Anonymous Patient (Development Preview)',
    authorRole: 'Development Preview Entry',
    isAnonymous: true,
    hasTreatmentCategoryConsent: false,
    isVerifiedStory: false,
    media: {
      src: '/images/services/service-onco-psychology.jpg',
      alt: 'Calm supportive consultation room for patients and caregivers',
      kind: 'story',
      focalPointClass: 'object-[50%_30%]',
    },
    consentStatus: 'approved',
    publicationStatus: 'published',
    hasPhotoConsent: false,
    isDevelopmentSample: true,
  },
];

function sanitizeForPublicPresentation(item: PatientTestimonialItem): PatientTestimonialItem {
  const safeMedia =
    item.media.kind === 'portrait' && !item.hasPhotoConsent
      ? DEFAULT_STORY_FALLBACK_MEDIA
      : item.media;

  return {
    ...item,
    patientName: item.isAnonymous ? undefined : item.patientName,
    treatmentCategory: item.hasTreatmentCategoryConsent ? item.treatmentCategory : undefined,
    media: safeMedia,
  };
}

/**
 * Returns only testimonials with approved consent and published status.
 * Enforces privacy masking for anonymous voices and unconsented portraits/categories.
 */
export function getPublishedTestimonials(): PatientTestimonialItem[] {
  const approvedPublished = PATIENT_TESTIMONIALS.filter(
    (item) =>
      item.consentStatus === 'approved' &&
      item.publicationStatus === 'published' &&
      !item.isDevelopmentSample &&
      item.quote.trim().length > 0,
  ).map(sanitizeForPublicPresentation);

  if (approvedPublished.length > 0) {
    return approvedPublished;
  }

  if (import.meta.env.DEV) {
    return DEV_SAMPLE_TESTIMONIALS.map(sanitizeForPublicPresentation);
  }

  return [];
}
