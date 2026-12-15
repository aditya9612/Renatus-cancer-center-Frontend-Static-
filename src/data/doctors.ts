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
    bio: 'Dr. Chakor Vora is a Cancer Treatment Specialist specializing in Medical Oncology at Renatus Cancer Centre, Pune, holding MBBS, MD – General Medicine, and D.M. – Medical Oncology qualifications.',
    image: '/images/dr-chakor-vora.jpg',
    imageAlt:
      'Portrait of Dr. Chakor Vora, Medical Oncology & Cancer Treatment Specialist at Renatus Cancer Centre',
    isVerified: true,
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
