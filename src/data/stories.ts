import type { PatientStoryItem } from '@/types';

export const STORY_TYPES: Array<'All' | PatientStoryItem['storyType']> = [
  'All',
  'Patient Story',
  'Video Testimonial',
  'Family Experience',
];

/**
 * Sample demonstration content only. Clearly identified as illustrative demo stories.
 */
export const DEMO_STORIES: PatientStoryItem[] = [
  {
    id: 'story-demo-1',
    title: 'Finding Steady Ground Through Early Breast Care',
    patientFirstName: 'Sunita R. (Demo Story)',
    careContext: 'Breast Cancer Care & Physiotherapy Pathway · Sample Content',
    storyType: 'Patient Story',
    quote:
      'From the very first consultation, nobody rushed our questions. Having nutrition and physiotherapy explained right alongside surgery gave our whole family peace of mind.',
    narrative:
      'Illustrative demonstration narrative showing how patients experience coordinated communication between breast surgery, medical oncology, and rehabilitation guidance.',
    image: '/images/treatment-breast-care.jpg',
    imageAlt: 'Illustrative editorial photograph of a compassionate breast care consultation',
    isDemoContent: true,
  },
  {
    id: 'story-demo-2',
    title: 'A Caregiver’s Perspective on Unhurried Oncology Support',
    patientFirstName: 'Vikram & Family (Demo Story)',
    careContext: 'Medical Oncology & Mental Health Support · Sample Content',
    storyType: 'Video Testimonial',
    quote:
      'When my mother started medical oncology therapy, knowing our family could speak openly with both her doctor and a counsellor changed how we coped every week.',
    narrative:
      'Illustrative demonstration video-story card showcasing an interactive modal transcript preview until real hospital-approved video testimonials are supplied.',
    videoDuration: '02:15 (Demo Preview)',
    videoTranscript: [
      '00:00 — "Walking into a calm clinic space immediately eased my mother’s anxiety on day one."',
      '00:42 — "Every medical term was translated into simple steps for our entire family."',
      '01:28 — "The clinical nutritionist adapted our regular home meals so she stayed strong between cycles."',
      '01:55 — "Demo note: Verified patient testimonial video files will be embedded here once supplied."',
    ],
    image: '/images/story-awareness-care.jpg',
    imageAlt: 'Illustrative editorial photograph of a smiling family outdoors',
    isDemoContent: true,
  },
  {
    id: 'story-demo-3',
    title: 'Strength at the Dining Table During Systemic Therapy',
    patientFirstName: 'Prakash M. (Demo Story)',
    careContext: 'Medical Oncology & Nutrition · Sample Content',
    storyType: 'Family Experience',
    quote:
      'Instead of handing us a generic list of rules, the nutrition team shaped small, familiar meals around days when appetite felt low.',
    narrative:
      'Illustrative demonstration story highlighting how practical clinical nutrition and caregiver guidance work together throughout oncology care.',
    image: '/images/hero-consultation.jpg',
    imageAlt: 'Illustrative editorial photograph of a specialist speaking calmly with a patient and family member',
    isDemoContent: true,
  },
];
