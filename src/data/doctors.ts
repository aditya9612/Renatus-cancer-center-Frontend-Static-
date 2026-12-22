import {
  DOCTOR_SPECIALTIES,
  DOCTOR_SPECIALTY_FILTER_OPTIONS,
  getSpecialtiesForDepartment,
} from '@/data/specialties';
import type {
  DoctorProfile,
  DoctorSpecialty,
  PendingDoctorVerificationRecord,
} from '@/types';

export { DOCTOR_SPECIALTIES, DOCTOR_SPECIALTY_FILTER_OPTIONS };

/**
 * Verified physician and specialist profiles at Renatus Cancer Centre.
 * Only specialists with confirmed qualifications, roles, and portraits are published publicly.
 */
export const VERIFIED_DOCTORS: DoctorProfile[] = [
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
    bio: 'Dr. Chakor Vora is dedicated to providing personalised, evidence-based cancer care. With over 10 years of experience in Medical Oncology, he specialises in chemotherapy, immunotherapy, targeted therapy, and the management of a wide range of cancers. Through Renatus Cancer Centre, his focus is on delivering comprehensive, multidisciplinary cancer treatment with compassion, clinical excellence, and a strong commitment to improving patient outcomes.',
    image: '/images/dr-chakor-vora.jpg',
    imageAlt:
      'Portrait of Dr. Chakor Vora, Medical Oncology & Cancer Treatment Specialist at Renatus Cancer Centre',
    isVerified: true,
  },
  {
    id: 'doc-dr-shefali-deshpande',
    slug: 'dr-shefali-deshpande',
    name: 'Dr. Shefali Deshpande',
    qualification: 'MBBS, MD – Medical Oncology',
    qualifications: [
      'MBBS',
      'MD – Medical Oncology',
    ],
    specialisation: 'Medical Oncologists',
    specialisationLabel: 'Medical Oncology',
    roleTitle: 'Medical Oncologist',
    experienceLabel: 'Medical Oncologist',
    languages: [],
    clinicalFocus: [
      'Solid Tumours & Haematological Malignancies',
      'Chemotherapy & Targeted Therapy',
      'Immunotherapy',
      'Preventive Oncology',
    ],
    consultationDays: 'By Appointment · Call 9403319191 for OPD Schedule',
    bio: 'Dr. Shefali Deshpande is a dedicated physician practicing Medical Oncology with over 7 years of experience in treating a wide spectrum of solid tumours and haematological malignancies across all age groups. She specialises in chemotherapy, targeted therapy, and immunotherapy, with a strong emphasis on ethical, evidence-based, and personalised cancer care. Her approach combines compassion and clinical expertise with multidisciplinary collaboration to provide comprehensive treatment tailored to each patient\'s needs and circumstances. She has a special interest in preventive oncology and improving access to quality cancer care for underserved communities.',
    image: '/images/dr-shefali-deshpande.jpg',
    imageAlt:
      'Portrait of Dr. Shefali Deshpande, Medical Oncologist at Renatus Cancer Centre',
    isVerified: true,
  },
  {
    id: 'doc-dr-parnavi-kherade',
    slug: 'dr-parnavi-kherade',
    name: 'Dr. Parnavi Kherade',
    qualification: 'Onco-Psychology & Emotional Wellbeing',
    specialisation: 'Psychology',
    specialisationLabel: 'Psychology',
    roleTitle: 'Consultant Onco-Psychologist',
    experienceLabel: 'Consultant Onco-Psychologist',
    languages: [],
    clinicalFocus: [
      'Psycho-Oncology & Emotional Support',
      'Patient & Caregiver Counselling',
      'Coping, Anxiety & Resilience Support',
      'Emotional Adjustment During Treatment & Recovery',
    ],
    consultationDays: 'By Appointment · Call 9403319191 for OPD Schedule',
    bio: 'Parnavi Kherade is a Consultant Onco-Psychologist dedicated to supporting the emotional and psychological well-being of individuals affected by cancer. She works closely with patients and caregivers to help them navigate the challenges of diagnosis, treatment, survivorship, and palliative care. Through evidence-based psychological interventions and compassionate care, she empowers individuals to build resilience, improve coping, and enhance their overall quality of life throughout the cancer journey.',
    image: '/images/dr-parnavi-kherade.jpg',
    imageAlt: 'Portrait of Dr. Parnavi Kherade, Consultant Onco-Psychologist at Renatus Cancer Centre',
    isVerified: true,
  },
  {
    id: 'doc-dr-reena-anto-johnson',
    slug: 'dr-reena-anto-johnson',
    name: 'Dr. Reena Anto Johnson',
    qualification: 'Consultant Breast Surgeon',
    specialisation: 'Breast Surgeons',
    specialisationLabel: 'Breast Surgery',
    roleTitle: 'Consultant Breast Surgeon',
    experienceLabel: 'Consultant Breast Surgeon',
    languages: [],
    clinicalFocus: [
      'Diagnosis & Management of Breast Diseases',
      'Breast-Conserving & Surgical Oncology',
      'Benign & Malignant Breast Conditions',
      'Multidisciplinary Breast Cancer Care',
    ],
    consultationDays: 'By Appointment · Call 9403319191 for OPD Schedule',
    bio: 'Dr. Reena Anto Johnson is a renowned Consultant Breast Surgeon at Renatus Cancer Center, dedicated to providing expert, compassionate, and personalized care for patients with breast conditions. Her practice focuses on the diagnosis, treatment, and management of both benign and malignant breast diseases, utilizing the latest evidence-based surgical techniques and a multidisciplinary approach.',
    image: '/images/dr-reena-anto-johnson.jpg',
    imageAlt: 'Portrait of Dr. Reena Anto Johnson, Consultant Breast Surgeon at Renatus Cancer Centre',
    isVerified: true,
  },
  {
    id: 'doc-purva-sharma',
    slug: 'purva-sharma',
    name: 'Purva Sharma',
    qualification: 'Clinical Dietitian | Onco Nutrition',
    qualifications: [
      'Master\'s Degree – Symbiosis International University',
      'Specialisation in Onco Nutrition',
    ],
    specialisation: 'Nutritionists',
    specialisationLabel: 'Onco Nutrition',
    roleTitle: 'Clinical Dietitian',
    experienceLabel: 'Clinical Dietitian | Onco Nutrition',
    languages: [],
    clinicalFocus: [
      'Onco Nutrition & Cancer Dietary Management',
      'Nutritional Support During Treatment',
      'Immunity & Stamina Through Diet',
      'Sustainable & Food-Based Health Strategies',
    ],
    consultationDays: 'By Appointment · Call 9403319191 for OPD Schedule',
    bio: 'Purva Sharma is a clinical dietitian with master\'s degree from Symbiosis International University. She specializes in onco nutrition. On the Scientific front she has published a paper in the Indian Journal of Public Health Research and Development, July 2019 issue. She believes that food is the cheapest and most sustainable health investment.',
    approachQuote: 'Food is the cheapest and most sustainable health investment.',
    image: '/images/purva-sharma.jpg',
    imageAlt: 'Portrait of Purva Sharma, Clinical Dietitian – Onco Nutrition at Renatus Cancer Centre',
    focalPointClass: 'object-[50%_18%]',
    profileFocalPointClass: 'object-[50%_42%]',
    isVerified: true,
  },
];

/**
 * Directory slots prepared for specialists awaiting formal qualification,
 * OPD schedule, and portrait verification from hospital administration.
 * Never published with unverified degrees or fabricated portraits.
 */
export const PENDING_VERIFICATION_DOCTORS: PendingDoctorVerificationRecord[] = [
  {
    id: 'pending-dr-aishwarya-ghule',
    name: 'Dr. Aishwarya Ghule',
    specialisation: 'Medical Oncologists',
    verifiedEventRole: 'Medical Oncologist, Renatus Cancer Centre',
    sourceReference: 'Verified speaker attribution in Sanaswadi community initiative (src/data/events.ts)',
    verificationStatus: 'pending-credentials-and-portrait',
  },
];

export function getDoctorsBySpecialty(specialty: 'All' | DoctorSpecialty): DoctorProfile[] {
  if (specialty === 'All') return VERIFIED_DOCTORS;
  return VERIFIED_DOCTORS.filter((doctor) => doctor.specialisation === specialty);
}

export function getDoctorsForDepartment(department: string): DoctorProfile[] {
  if (!department) return VERIFIED_DOCTORS;
  const matchingSpecialties = getSpecialtiesForDepartment(department);
  return VERIFIED_DOCTORS.filter((doctor) =>
    matchingSpecialties.includes(doctor.specialisation),
  );
}
