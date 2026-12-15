import type { DoctorSpecialty, SpecialtyMetadata } from '@/types';

/**
 * Single verified source of truth for the five clinical & supportive specialties
 * across Header navigation, Footer, Experts filters, and Appointment booking.
 */
export const DOCTOR_SPECIALTIES: DoctorSpecialty[] = [
  'Medical Oncologists',
  'Breast Surgeons',
  'Psychology',
  'Nutritionists',
  'Physiotherapy',
];

export const DOCTOR_SPECIALTY_FILTER_OPTIONS: Array<'All' | DoctorSpecialty> = [
  'All',
  ...DOCTOR_SPECIALTIES,
];

export const SPECIALTY_DIRECTORY_META: Record<DoctorSpecialty, SpecialtyMetadata> = {
  'Medical Oncologists': {
    id: 'Medical Oncologists',
    label: 'Medical Oncologists',
    departmentName: 'Medical Oncology',
    description:
      'Consultants guiding systemic oncology therapies, chemotherapy daycare, immunotherapy, and targeted protocols.',
    treatmentRoute: '/treatments/medical-oncology',
    bookingDepartment: 'Medical Oncology',
    badge: 'Core Oncology',
  },
  'Breast Surgeons': {
    id: 'Breast Surgeons',
    label: 'Breast Surgeons',
    departmentName: 'Breast Surgery',
    description:
      'Surgical oncology specialists dedicated to breast evaluation, breast-conserving surgery, and coordinated care.',
    treatmentRoute: '/treatments/breast-surgery',
    bookingDepartment: 'Breast Surgery',
    badge: 'Surgical Care',
  },
  Psychology: {
    id: 'Psychology',
    label: 'Psychology',
    departmentName: 'Mental Health',
    description:
      'Psycho-oncology specialists offering confidential emotional and caregiver support across diagnosis and recovery.',
    treatmentRoute: '/treatments/nutrition-and-supportive-care#mental-health',
    bookingDepartment: 'Mental Health',
    badge: 'Supportive Care',
  },
  Nutritionists: {
    id: 'Nutritionists',
    label: 'Nutritionists',
    departmentName: 'Nutrition',
    description:
      'Clinical oncology dietitians crafting home-cooked, tolerance-friendly nutrition plans to support immunity and stamina.',
    treatmentRoute: '/treatments/nutrition-and-supportive-care#nutrition',
    bookingDepartment: 'Nutrition',
    badge: 'Supportive Care',
  },
  Physiotherapy: {
    id: 'Physiotherapy',
    label: 'Physiotherapy',
    departmentName: 'Physiotherapy',
    description:
      'Oncology physiotherapists supporting post-surgical shoulder mobility, lymphoedema prevention, and fatigue recovery.',
    treatmentRoute: '/treatments/nutrition-and-supportive-care#physiotherapy',
    bookingDepartment: 'Physiotherapy',
    badge: 'Rehabilitation',
  },
};

export interface DepartmentBookingConfig {
  department: string;
  specialties: DoctorSpecialty[];
}

export const DEPARTMENT_BOOKING_CONFIGS: DepartmentBookingConfig[] = [
  { department: 'Medical Oncology', specialties: ['Medical Oncologists'] },
  { department: 'Breast Cancer Care', specialties: ['Breast Surgeons', 'Medical Oncologists'] },
  { department: 'Breast Surgery', specialties: ['Breast Surgeons'] },
  { department: 'Cancer Prevention', specialties: ['Medical Oncologists'] },
  { department: 'Nutrition', specialties: ['Nutritionists'] },
  { department: 'Mental Health', specialties: ['Psychology'] },
  { department: 'Physiotherapy', specialties: ['Physiotherapy'] },
];

const DEPARTMENT_SYNONYM_MAP: Record<string, string> = {
  'medical oncology': 'Medical Oncology',
  'medical oncologists': 'Medical Oncology',
  'breast cancer': 'Breast Cancer Care',
  'breast cancer care': 'Breast Cancer Care',
  'breast surgery': 'Breast Surgery',
  'breast surgeons': 'Breast Surgery',
  'cancer prevention': 'Cancer Prevention',
  nutrition: 'Nutrition',
  nutritionists: 'Nutrition',
  'mental health': 'Mental Health',
  psychology: 'Mental Health',
  physiotherapy: 'Physiotherapy',
  'onco physiotherapy': 'Physiotherapy',
  'onco nutrition': 'Nutrition',
  'onco psychology': 'Mental Health',
};

export function normalizeBookingDepartment(raw?: string | null): string {
  if (!raw) return '';
  const cleaned = raw.trim().toLowerCase();
  if (DEPARTMENT_SYNONYM_MAP[cleaned]) {
    return DEPARTMENT_SYNONYM_MAP[cleaned];
  }
  const exact = DEPARTMENT_BOOKING_CONFIGS.find(
    (item) => item.department.toLowerCase() === cleaned,
  );
  return exact ? exact.department : '';
}

export function getSpecialtiesForDepartment(department: string): DoctorSpecialty[] {
  const normalized = normalizeBookingDepartment(department) || department;
  const match = DEPARTMENT_BOOKING_CONFIGS.find(
    (item) => item.department.toLowerCase() === normalized.toLowerCase(),
  );
  return match ? match.specialties : [...DOCTOR_SPECIALTIES];
}
