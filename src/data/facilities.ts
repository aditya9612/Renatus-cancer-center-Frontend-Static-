import type { FacilityItem } from '@/types';

export const FACILITY_CATEGORIES: Array<'All' | FacilityItem['category']> = [
  'All',
  'Hospital Interiors',
  'Consultation Areas',
  'Treatment Facilities',
  'Patient Care Areas',
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'fac-reception',
    title: 'Welcome & Patient Concierge Atrium',
    category: 'Hospital Interiors',
    description:
      'Calm, natural-toned reception sanctuary designed to replace clinical anxiety with warmth, privacy, and clear wayfinding.',
    image: '/images/facility-reception.jpg',
    imageAlt: 'Illustrative architectural visual of a tranquil cancer centre reception atrium',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'fac-lounge',
    title: 'Daylit Family Lounge & Sanctuary',
    category: 'Hospital Interiors',
    description:
      'Quiet seating zones bathed in soft natural light so patients and relatives can rest comfortably before or between consultations.',
    image: '/images/hero-sanctuary.jpg',
    imageAlt: 'Illustrative visual of a modern calm hospital atrium lounge with natural timber and daylight',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'fac-consult-suite',
    title: 'Private Family Consultation Suites',
    category: 'Consultation Areas',
    description:
      'Sound-buffered, unhurried consultation rooms where specialists review scans, answer questions, and plan care alongside loved ones.',
    image: '/images/facility-consultation-suite.jpg',
    imageAlt: 'Illustrative visual of a private oncology family consultation suite',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'fac-tumor-board',
    title: 'Diagnostic & Multidisciplinary Review Room',
    category: 'Consultation Areas',
    description:
      'Dedicated clinical collaboration environment supporting coordinated review across medical oncology and breast surgery.',
    image: '/images/pillar-clinical-excellence.jpg',
    imageAlt: 'Illustrative visual of specialists reviewing medical imaging in a clinical suite',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'fac-infusion',
    title: 'Private Daycare Oncology Infusion Bays',
    category: 'Treatment Facilities',
    description:
      'Ergonomic daylight infusion suites focused on privacy, calm acoustics, and close nursing attentiveness.',
    image: '/images/treatment-medical-oncology.jpg',
    imageAlt: 'Illustrative visual of a serene private oncology infusion chair room',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'fac-surgical-prep',
    title: 'Breast Care & Surgical Planning Wing',
    category: 'Treatment Facilities',
    description:
      'Dedicated spaces tailored for respectful breast evaluation, surgical counselling, and post-operative assessment.',
    image: '/images/facility-consultation-suite.jpg',
    imageAlt: 'Illustrative visual of a modern surgical oncology planning environment',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'fac-rehab',
    title: 'Physiotherapy & Mobility Studio',
    category: 'Patient Care Areas',
    description:
      'Warm timber rehabilitation space supporting post-surgical mobility, lymphoedema awareness, and restorative stamina.',
    image: '/images/treatment-supportive-rehab.jpg',
    imageAlt: 'Illustrative visual of a sunlit physiotherapy rehabilitation studio',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'fac-nutrition',
    title: 'Nutrition & Mental Health Counselling Corner',
    category: 'Patient Care Areas',
    description:
      'Welcoming rooms set apart for confidential emotional support and tailored oncology meal planning.',
    image: '/images/pillar-holistic-healing.jpg',
    imageAlt: 'Illustrative visual of a calm oncology nutrition and counselling room',
    isIllustrativePlaceholder: true,
  },
];
