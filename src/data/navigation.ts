import { DOCTOR_SPECIALTIES, SPECIALTY_DIRECTORY_META } from '@/data/specialties';
import type { NavItem, NavSubItem } from '@/types';

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { labelKey: 'nav.home', fallbackLabel: 'Home', to: '/' },
  { labelKey: 'nav.about', fallbackLabel: 'About Us', to: '/about' },
  {
    labelKey: 'nav.treatments',
    fallbackLabel: 'Treatments',
    to: '/treatments',
    megaMenuKey: 'treatments',
  },
  {
    labelKey: 'nav.experts',
    fallbackLabel: 'Our Experts',
    to: '/experts',
    megaMenuKey: 'experts',
  },
  { labelKey: 'nav.blogs', fallbackLabel: 'Blogs', to: '/blogs' },
  { labelKey: 'nav.events', fallbackLabel: 'Events', to: '/events' },
  {
    labelKey: 'nav.prevention',
    fallbackLabel: 'Cancer Prevention',
    to: '/cancer-prevention',
  },
  { labelKey: 'nav.contact', fallbackLabel: 'Contact', to: '/contact' },
];

export const TREATMENTS_MEGA_MENU: NavSubItem[] = [
  {
    label: 'Medical Oncology',
    description: 'Systemic therapies, chemotherapy coordination, targeted care, and monitoring.',
    to: '/treatments/medical-oncology',
    badge: 'Core Specialty',
  },
  {
    label: 'Breast Cancer Care',
    description: 'Comprehensive diagnostic evaluation and personalised breast oncology pathways.',
    to: '/treatments/breast-cancer',
    badge: 'Dedicated Care',
  },
  {
    label: 'Breast Surgery',
    description: 'Precision surgical consultation, breast-conserving planning, and recovery care.',
    to: '/treatments/breast-surgery',
    badge: 'Surgical',
  },
  {
    label: 'Cancer Prevention',
    description: 'Early detection awareness, screening guidance, and risk reduction support.',
    to: '/cancer-prevention',
  },
  {
    label: 'Nutrition',
    description: 'Individualised clinical oncology nutrition during treatment and recovery.',
    to: '/treatments/nutrition-and-supportive-care#nutrition',
  },
  {
    label: 'Mental Health',
    description: 'Compassionate psycho-oncology counselling for patients and caregivers.',
    to: '/treatments/nutrition-and-supportive-care#mental-health',
  },
  {
    label: 'Physiotherapy',
    description: 'Restorative mobility, lymphoedema awareness, and post-treatment strength.',
    to: '/treatments/nutrition-and-supportive-care#physiotherapy',
  },
];

/**
 * Generated directly from the single source of truth (`DOCTOR_SPECIALTIES`)
 * so Header, Footer, ExpertsPage, and AppointmentForm stay synchronized.
 */
export const EXPERTS_MEGA_MENU: NavSubItem[] = [
  ...DOCTOR_SPECIALTIES.map((specialty) => {
    const meta = SPECIALTY_DIRECTORY_META[specialty];
    return {
      label: meta.label,
      description: meta.description,
      to: `/experts?specialty=${encodeURIComponent(specialty)}`,
      badge: meta.badge,
    };
  }),
  {
    label: 'All Specialists & Care Departments',
    description: 'Browse verified specialists and book consultations by clinical department.',
    to: '/experts',
  },
];

export const FOOTER_LINKS = {
  about: [
    { label: 'About Renatus', to: '/about' },
    { label: 'Mission & Vision', to: '/mission-and-vision' },
    { label: 'Hospital Facilities', to: '/facilities' },
    { label: 'Patient Stories', to: '/patient-stories' },
  ],
  treatments: [
    { label: 'All Treatments', to: '/treatments' },
    { label: 'Medical Oncology', to: '/treatments/medical-oncology' },
    { label: 'Breast Cancer Care', to: '/treatments/breast-cancer' },
    { label: 'Breast Surgery', to: '/treatments/breast-surgery' },
    { label: 'Nutrition & Supportive Care', to: '/treatments/nutrition-and-supportive-care' },
    { label: 'Cancer Prevention', to: '/cancer-prevention' },
  ],
  experts: [
    { label: 'Our Medical Experts', to: '/experts' },
    ...DOCTOR_SPECIALTIES.map((specialty) => ({
      label: specialty,
      to: `/experts?specialty=${encodeURIComponent(specialty)}`,
    })),
  ],
  resources: [
    { label: 'Cancer Awareness Blogs', to: '/blogs' },
    { label: 'Community Events', to: '/events' },
    { label: 'Frequently Asked Questions', to: '/faq' },
    { label: 'Book Appointment', to: '/book-appointment' },
    { label: 'Search Website', to: '/search' },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
} as const;
