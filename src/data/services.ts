import type { HospitalServiceItem } from '@/types';

/**
 * Verified clinical and supportive oncology services offered at Renatus Cancer Centre.
 */
export const HOSPITAL_SERVICES: HospitalServiceItem[] = [
  {
    id: 'chemotherapy-daycare',
    numberLabel: '01',
    disciplineTag: 'Medical Oncology Daycare',
    title: 'Chemotherapy Daycare Services',
    description:
      'Structured outpatient chemotherapy administration delivered under expert oncologists by trained oncology nurses in a sterile, comfortable daycare setting.',
    highlights: [
      'Chemotherapy administration under expert oncologists, by onco nurses.',
      'Safe, sterile, and comfortable environment for patients.',
      'Personalised treatment protocols to enhance outcomes.',
    ],
    image: '/images/treatment-medical-oncology.jpg',
    imageAlt:
      'Private oncology chemotherapy daycare suite with ergonomic recliner, infusion stand, and warm natural daylight',
    bookingDepartment: 'Medical Oncology',
    treatmentRoute: '/treatments/medical-oncology',
  },
  {
    id: 'immunotherapy',
    numberLabel: '02',
    disciplineTag: 'Systemic Immune Care',
    title: 'Immunotherapy',
    description:
      'Cancer cells camouflage themselves as normal body cells so defence cells do not attack them. Immunotherapy removes this camouflage to help the immune system recognise and target cancer cells.',
    highlights: [
      'Helps prevent cancer cells from escaping the immune system and aids in killing cancer cells.',
      'Administered from regular saline pints as infusions without the grave side effects of chemotherapy.',
      'Potential risk of exacerbation or unmasking of autoimmune diseases is discussed with our team prior to treatment.',
    ],
    image: '/images/services/service-immunotherapy.jpg',
    imageAlt:
      'Scientific medical visualisation of immunotherapy helping immune cells recognise and target camouflaged cancer cells',
    bookingDepartment: 'Medical Oncology',
    treatmentRoute: '/treatments/medical-oncology',
  },
  {
    id: 'targeted-therapy',
    numberLabel: '03',
    disciplineTag: 'Precision Oncology',
    title: 'Targeted Therapy',
    description:
      'Normal cells convert into cancer cells due to gene mutations, some of which are key to their growth. Targeted therapy directs a precision attack against these key mutations while keeping side effects to a minimum.',
    highlights: [
      'Targets specific key gene mutations responsible for cancer cell growth.',
      'Delivers a well-thought-out precision attack on cancer cells.',
      'Aims for effective clinical results while keeping side effects to a minimum.',
    ],
    image: '/images/services/service-targeted-therapy.jpg',
    imageAlt:
      'Precision oncology workspace illustrating targeted gene-mutation therapy and clinical diagnostics',
    bookingDepartment: 'Medical Oncology',
    treatmentRoute: '/treatments/medical-oncology',
  },
  {
    id: 'procedures',
    numberLabel: '04',
    disciplineTag: 'Diagnostic & Relief Care',
    title: 'Procedures',
    description:
      'Essential clinical procedures performed safely during cancer treatment to assess marrow health, diagnose blood cancers, guide treatment decisions, and relieve fluid-related discomfort.',
    highlights: [
      'Bone marrow aspiration to assess marrow health, diagnose blood cancers, and guide treatment decisions.',
      'Tapping procedures such as thoracentesis and paracentesis to safely remove excess fluid from the chest or abdomen.',
      'Relieves discomfort, improves breathing, and supports accurate diagnostic evaluation.',
    ],
    image: '/images/services/service-procedures.jpg',
    imageAlt:
      'Clean clinical oncology procedure suite prepared for sterile diagnostic and supportive fluid procedures',
    bookingDepartment: 'Medical Oncology',
    treatmentRoute: '/treatments/medical-oncology',
  },
  {
    id: 'onco-nursing',
    numberLabel: '05',
    disciplineTag: 'Dedicated Clinical Nursing',
    title: 'Onco Nursing',
    description:
      'Our oncology nursing team consists of highly experienced, specially trained nurses committed to ensuring safe, efficient, and compassionate cancer care.',
    highlights: [
      'Highly experienced, specially trained nurses delivering attentive and compassionate care.',
      'Skilled in preparing and administering chemotherapy strictly according to clinical protocols.',
      'Precision handling of cytotoxic medications to maintain patient and staff safety.',
    ],
    image: '/images/services/service-onco-nursing.jpg',
    imageAlt:
      'Compassionate Indian oncology nurse checking an infusion pump beside a patient in a bright daycare room',
    bookingDepartment: 'Medical Oncology',
    treatmentRoute: '/treatments/medical-oncology',
  },
  {
    id: 'onco-physiotherapy',
    numberLabel: '06',
    disciplineTag: 'Rehabilitation & Mobility',
    title: 'Onco Physiotherapy',
    description:
      'Individualised physical rehabilitation tailored to help oncology patients improve mobility, reduce fatigue, and restore everyday functionality.',
    highlights: [
      'Individualised physical rehabilitation to improve mobility and restore functionality.',
      'Targeted pain management and specialised lymphedema care.',
      'Guided strength-building exercises to help reduce treatment-related fatigue.',
    ],
    image: '/images/treatment-supportive-rehab.jpg',
    imageAlt:
      'Sunlit oncology physiotherapy and restorative movement rehabilitation room with timber accents',
    bookingDepartment: 'Physiotherapy',
    treatmentRoute: '/treatments/nutrition-and-supportive-care#physiotherapy',
  },
  {
    id: 'onco-nutrition',
    numberLabel: '07',
    disciplineTag: 'Clinical Dietetics',
    title: 'Onco Nutrition',
    description:
      'Tailored clinical nutrition plans crafted to help manage treatment side effects, sustain stamina, and enhance recovery throughout cancer care.',
    highlights: [
      'Tailored nutrition plans to manage treatment side effects and enhance recovery.',
      'Focused on maintaining strength and supporting immunity during therapy.',
      'Practical dietary guidance designed to protect quality of life.',
    ],
    image: '/images/services/service-onco-nutrition.jpg',
    imageAlt:
      'Healthy clinical oncology nutrition bowl with fresh vegetables, whole grains, and herbal tea on a sunlit wooden table',
    bookingDepartment: 'Nutrition',
    treatmentRoute: '/treatments/nutrition-and-supportive-care#nutrition',
  },
  {
    id: 'onco-psychology',
    numberLabel: '08',
    disciplineTag: 'Emotional Wellbeing',
    title: 'Onco Psychology',
    description:
      'Emotional and psychological support delivered through evidence-based therapies for both patients and caregivers navigating cancer care.',
    highlights: [
      'Emotional and psychological support through evidence-based therapies.',
      'Counselling for patients and caregivers to improve coping and resilience.',
      'Supportive guidance for emotional adjustment throughout treatment and recovery.',
    ],
    image: '/images/services/service-onco-psychology.jpg',
    imageAlt:
      'Calm private psycho-oncology counselling room with clinician supporting a patient and family caregiver',
    bookingDepartment: 'Mental Health',
    treatmentRoute: '/treatments/nutrition-and-supportive-care#mental-health',
  },
  {
    id: 'pathology-diagnostics',
    numberLabel: '09',
    disciplineTag: 'Laboratory & Evaluation',
    title: 'Pathology and Diagnostic Services',
    description:
      'Accurate and timely diagnostic testing coordinated closely with the oncology team for integrated, precise treatment planning.',
    highlights: [
      'Accurate and timely diagnostic testing to guide informed treatment decisions.',
      'Close coordination with the oncology team for integrated, precise care planning.',
      'Structured laboratory evaluation supporting clarity across every phase of care.',
    ],
    image: '/images/services/service-pathology-diagnostics.jpg',
    imageAlt:
      'Modern oncology pathology and diagnostic laboratory with specimen tubes, microscope, and clinical analyst',
    bookingDepartment: 'Medical Oncology',
    treatmentRoute: '/treatments/medical-oncology',
  },
  {
    id: 'surgical-oncology',
    numberLabel: '10',
    disciplineTag: 'Multidisciplinary Surgery',
    title: 'Surgical Oncology',
    description:
      'Experienced onco-surgeons skilled in advanced cancer surgeries, collaborating with multidisciplinary teams for comprehensive pre- and post-surgical care.',
    highlights: [
      'Experienced onco-surgeons skilled in advanced cancer surgeries.',
      'Collaborative planning with multidisciplinary oncology teams.',
      'Coordinated care covering both pre-surgical readiness and post-surgical recovery.',
    ],
    image: '/images/services/service-surgical-oncology.jpg',
    imageAlt:
      'Multidisciplinary surgical oncology team operating under bright lamps in a modern sterile operating theatre',
    bookingDepartment: 'Breast Surgery',
    treatmentRoute: '/treatments/breast-surgery',
  },
];
