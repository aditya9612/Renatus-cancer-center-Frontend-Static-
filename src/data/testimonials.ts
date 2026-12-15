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
  alt: 'Calm, welcoming interior at Renatus Cancer Centre',
  kind: 'story' as const,
};

/**
 * Approved patient & family feedback published on Renatus Cancer Centre.
 * Shared as a single source of truth by the homepage Patient Stories showcase
 * and the dedicated `/patient-stories` route.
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
    isVerifiedStory: true,
    verifiedLabel: 'Verified Patient Feedback',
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
    storyLabel: 'FAMILY EXPERIENCE',
    headline: 'Approachable, cordial guidance and attentive care for our 90-year-old father-in-law.',
    quote:
      'One of the best oncologists. He treated my father-in-law who is 90 years old and the treatment was very effective. Dr Vora explains all aspects of treatment and is always approachable and cordial.',
    patientName: 'Hima Prasanth',
    authorRole: 'Family Caregiver · Renatus Cancer Centre',
    isAnonymous: false,
    treatmentCategory: 'Medical Oncology',
    hasTreatmentCategoryConsent: true,
    isVerifiedStory: true,
    verifiedLabel: 'Verified Family Feedback',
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
  return PATIENT_TESTIMONIALS.filter(
    (item) =>
      item.consentStatus === 'approved' &&
      item.publicationStatus === 'published' &&
      item.quote.trim().length > 0,
  ).map(sanitizeForPublicPresentation);
}
