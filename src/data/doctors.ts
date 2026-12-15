import type { DoctorProfile, DoctorSpecialty } from '@/types';

export const DOCTOR_SPECIALTIES: Array<'All' | DoctorSpecialty> = [
  'All',
  'Medical Oncologists',
  'Psychology',
  'Nutritionists',
];

/**
 * Specialist directory for Renatus Cancer Centre.
 * Verified physician profiles (isDemoProfile: false) appear alongside
 * illustrative demonstration profiles for roles awaiting verified credentials.
 */
export const DEMO_DOCTORS: DoctorProfile[] = [
  {
    id: 'doc-dr-chakor-vora',
    slug: 'dr-chakor-vora',
    name: 'Dr. Chakor Vora',
    qualification: 'MBBS, MD – General Medicine, D.M. – Medical Oncology',
    qualifications: [
      'MBBS',
      'MD – General Medicine',
      'D.M. – Medical Oncology',
    ],
    specialisation: 'Medical Oncologists',
    specialisationLabel: 'Medical Oncology',
    roleTitle: 'Cancer Treatment Specialist',
    experienceLabel: 'Cancer Treatment Specialist',
    languages: [],
    clinicalFocus: [
      'Systemic Oncology & Cancer Treatment',
      'Chemotherapy & Daycare Infusion Care',
      'Targeted & Immunotherapy Evaluation',
      'Multidisciplinary Oncology Coordination',
    ],
    consultationDays: 'By Appointment · Call 9403319191 for OPD Schedule',
    bio: 'Dr. Chakor Vora is a Cancer Treatment Specialist specializing in Medical Oncology at Renatus Cancer Centre, Pune, holding MBBS, MD – General Medicine, and D.M. – Medical Oncology qualifications.',
    image: '/images/dr-chakor-vora.jpg',
    imageAlt: 'Portrait of Dr. Chakor Vora, Medical Oncology & Cancer Treatment Specialist at Renatus Cancer Centre',
    isDemoProfile: false,
  },
  {
    id: 'doc-dr-parnavi-kherade',
    slug: 'dr-parnavi-kherade',
    name: 'Dr. Parnavi Kherade',
    qualification: 'Onco-Psychology & Emotional Wellbeing',
    specialisation: 'Psychology',
    specialisationLabel: 'Psychology',
    roleTitle: 'Psycho-Oncology Specialist',
    experienceLabel: 'Psycho-Oncology Specialist',
    languages: [],
    clinicalFocus: [
      'Psycho-Oncology & Emotional Support',
      'Patient & Caregiver Counselling',
      'Coping, Anxiety & Resilience Support',
      'Emotional Adjustment During Treatment & Recovery',
    ],
    consultationDays: 'By Appointment · Call 9403319191 for OPD Schedule',
    bio: 'Dr. Parnavi Kherade specializes in Psychology at Renatus Cancer Centre, Pune, providing empathetic emotional and psychological support for patients and caregivers throughout cancer care and recovery.',
    image: '/images/dr-parnavi-kherade.jpg',
    imageAlt: 'Portrait of Dr. Parnavi Kherade, Psychology Specialist at Renatus Cancer Centre',
    isDemoProfile: false,
  },
  {
    id: 'doc-demo-3',
    slug: 'dt-ananya-joshi-demo',
    name: 'Ananya Joshi (Demo Profile)',
    qualification: 'MSc (Clinical Nutrition), Oncology Nutrition Certification',
    specialisation: 'Nutritionists',
    roleTitle: 'Clinical Oncology Nutritionist',
    experienceLabel: 'Illustrative Clinical Nutritionist Profile',
    languages: ['English', 'Marathi', 'Hindi'],
    clinicalFocus: [
      'Chemotherapy & Recovery Nutrition',
      'Practical Home-Cooked Oncology Meal Plans',
      'Weight & Hydration Support',
    ],
    consultationDays: 'Tue – Sat · By Appointment (Demo Schedule)',
    bio: 'Illustrative sample profile representing an Oncology Nutritionist who translates complex dietary needs into comforting, familiar Indian meals tailored to treatment tolerance and healing.',
    approachQuote:
      'Good oncology nutrition feels comforting and achievable at the family dining table—never overwhelming or punitive.',
    image: '/images/doctor-breast-surgeon.jpg',
    imageAlt: 'Illustrative portrait of an oncology nutritionist at Renatus Cancer Centre',
    isDemoProfile: true,
  },
  {
    id: 'doc-demo-4',
    slug: 'dr-rohan-patwardhan-demo',
    name: 'Dr. Rohan Patwardhan (Demo Profile)',
    qualification: 'MD (Medicine), DNB (Medical Oncology)',
    specialisation: 'Medical Oncologists',
    roleTitle: 'Consultant · Medical Oncology & Cancer Prevention',
    experienceLabel: 'Illustrative Medical Oncologist Profile',
    languages: ['English', 'Marathi', 'Hindi'],
    clinicalFocus: [
      'Solid Tumour Medical Oncology',
      'Early Detection & Screening Guidance',
      'Supportive Symptom Care',
    ],
    consultationDays: 'Tue – Sat · By Appointment (Demo Schedule)',
    bio: 'Illustrative sample profile representing a Consultant Medical Oncologist focused on personalised systemic oncology protocols, second opinions, and preventive cancer counselling.',
    approachQuote:
      'Steady guidance means listening carefully first, coordinating across specialties, and standing beside families at every review.',
    image: '/images/doctor-oncologist-placeholder.svg',
    imageAlt: 'Illustrative portrait of a consultant medical oncologist at Renatus Cancer Centre',
    isDemoProfile: true,
  },
];
