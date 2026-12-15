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
      'Calm, natural-toned reception environment designed to replace clinical anxiety with warmth, privacy, and clear wayfinding.',
    image: '/images/facility-reception.jpg',
    imageAlt: 'Tranquil cancer centre reception atrium with warm daylight',
  },
  {
    id: 'fac-lounge',
    title: 'Daylit Family Lounge & Sanctuary',
    category: 'Hospital Interiors',
    description:
      'Quiet seating zones bathed in soft natural light so patients and relatives can rest comfortably before or between consultations.',
    image: '/images/hero-sanctuary.jpg',
    imageAlt: 'Calm hospital atrium lounge with natural timber and daylight',
  },
  {
    id: 'fac-consult-suite',
    title: 'Private Family Consultation Suites',
    category: 'Consultation Areas',
    description:
      'Sound-buffered, unhurried consultation rooms where specialists review scans, answer questions, and plan care alongside loved ones.',
    image: '/images/facility-consultation-suite.jpg',
    imageAlt: 'Private oncology family consultation suite',
  },
  {
    id: 'fac-tumor-board',
    title: 'Diagnostic & Multidisciplinary Review Room',
    category: 'Consultation Areas',
    description:
      'Dedicated clinical collaboration environment supporting coordinated review across medical oncology and breast surgery.',
    image: '/images/pillar-clinical-excellence.jpg',
    imageAlt: 'Specialists reviewing medical imaging in a clinical suite',
  },
  {
    id: 'fac-infusion',
    title: 'Private Daycare Oncology Infusion Bays',
    category: 'Treatment Facilities',
    description:
      'Ergonomic daylight infusion suites focused on privacy, calm acoustics, and close nursing attentiveness.',
    image: '/images/treatment-medical-oncology.jpg',
    imageAlt: 'Private oncology infusion bay with natural light',
  },
  {
    id: 'fac-surgical-prep',
    title: 'Breast Care & Surgical Planning Wing',
    category: 'Treatment Facilities',
    description:
      'Dedicated spaces tailored for respectful breast evaluation, surgical counselling, and post-operative assessment.',
    image: '/images/facility-consultation-suite.jpg',
    imageAlt: 'Surgical oncology planning and consultation room',
  },
  {
    id: 'fac-rehab',
    title: 'Physiotherapy & Mobility Studio',
    category: 'Patient Care Areas',
    description:
      'Warm rehabilitation space supporting post-surgical mobility, lymphoedema awareness, and restorative stamina.',
    image: '/images/treatment-supportive-rehab.jpg',
    imageAlt: 'Sunlit physiotherapy rehabilitation studio',
  },
  {
    id: 'fac-nutrition',
    title: 'Nutrition & Mental Health Counselling Corner',
    category: 'Patient Care Areas',
    description:
      'Welcoming rooms set apart for confidential emotional support and tailored oncology meal planning.',
    image: '/images/pillar-holistic-healing.jpg',
    imageAlt: 'Calm oncology nutrition and counselling room',
  },
];
