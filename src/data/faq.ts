import type { FaqItem } from '@/types';

export const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Appointments',
  'Hospital Services',
  'Specialists',
  'Consultation Procedures',
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments',
    question: 'How can I request an appointment at Renatus Cancer Centre?',
    answer:
      'You can request a consultation through our online Book Appointment form (currently demonstrated in frontend preview mode) or reach our reception directly on 9403319191 or reception@renatuscentre.com to confirm available slots.',
  },
  {
    id: 'faq-2',
    category: 'Consultation Procedures',
    question: 'What documents and medical reports should I bring to my first visit?',
    answer:
      'Please carry all previous blood investigations, imaging CDs/films and written reports (ultrasound, mammography, CT, PET, or MRI), biopsy or pathology reports, current medication lists, and any prior surgical or discharge summaries.',
  },
  {
    id: 'faq-3',
    category: 'Hospital Services',
    question: 'Which core treatments and supportive services are available at Renatus?',
    answer:
      'Renatus Cancer Centre offers Medical Oncology, Breast Cancer Care, Breast Surgery, Cancer Prevention guidance, Clinical Nutrition, Mental Health support, and Physiotherapy under coordinated care pathways.',
  },
  {
    id: 'faq-4',
    category: 'Specialists',
    question: 'Can I seek a second opinion with your Medical Oncologists or Breast Surgeons?',
    answer:
      'Yes. Patients and families frequently consult our specialists for second opinions or clarification of existing pathology and treatment recommendations. Bringing complete prior reports helps make the review thorough.',
  },
  {
    id: 'faq-5',
    category: 'Hospital Services',
    question: 'Are nutrition, mental health, and physiotherapy available alongside active cancer treatment?',
    answer:
      'Yes. Supportive disciplines including Nutrition, Mental Health counselling, and Physiotherapy are designed to work concurrently with medical oncology and breast surgery—not just as an afterthought.',
  },
  {
    id: 'faq-6',
    category: 'Consultation Procedures',
    question: 'Can a family member or caregiver accompany the patient during consultations?',
    answer:
      'Absolutely. We encourage patients to bring a trusted family member or caregiver to consultations so everyone shares clear understanding of findings, options, and care steps.',
  },
  {
    id: 'faq-7',
    category: 'Appointments',
    question: 'Where is Renatus Cancer Centre located in Pune?',
    answer:
      'We are located at Mitra Mandal Chowk, Saras Baug Road, Opposite Patil Plaza, Mitra Mandal Colony, Parvati Paytha, Pune, Maharashtra 411009.',
  },
];
