import type { TreatmentItem } from '@/types';

/**
 * Strictly scoped to the 7 treatment categories confirmed for Renatus Cancer Centre.
 */
export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'medical-oncology',
    title: 'Medical Oncology',
    categoryGroup: 'Core Oncology',
    route: '/treatments/medical-oncology',
    shortDescription:
      'Evidence-based systemic therapies, personalised treatment protocols, and continuous clinical monitoring.',
    overview:
      'Medical Oncology at Renatus Cancer Centre centres on thoughtful systemic cancer care—integrating diagnostic interpretation, chemotherapy protocols, targeted therapy planning, immunotherapy evaluation, and supportive symptom management tailored to each patient.',
    keyFocusAreas: [
      'Comprehensive evaluation and staging correlation before therapy initiation',
      'Personalised systemic regimens including chemotherapy, targeted, and hormone therapies',
      'Attentive daycare infusion supervision with comfort-focused nursing care',
      'Proactive management of side effects alongside clinical nutrition and mental health',
    ],
    patientExpectations: [
      'Detailed discussion of treatment goals, schedules, and anticipated milestones',
      'Coordinated lab monitoring and clear caregiver instructions between visits',
      'Direct coordination with breast surgery and supportive rehabilitation teams',
    ],
    careTeamRoles: ['Medical Oncologists', 'Oncology Nursing Care', 'Clinical Nutritionists'],
    image: '/images/treatment-medical-oncology.jpg',
    imageAlt: 'Calm private oncology daycare infusion room with soft natural light (illustrative visual)',
    isIllustrativeMedia: true,
  },
  {
    id: 'breast-cancer',
    title: 'Breast Cancer Care',
    categoryGroup: 'Surgical & Breast Care',
    route: '/treatments/breast-cancer',
    shortDescription:
      'Dedicated, empathetic evaluation and integrated care pathways focused exclusively on breast health and oncology.',
    overview:
      'Facing a breast symptom or diagnosis demands clarity, privacy, and reassurance. Our Breast Cancer pathway coordinates clinical evaluation, imaging review, medical oncology, breast surgery, and emotional recovery within one gentle, dignified setting.',
    keyFocusAreas: [
      'Compassionate breast clinic evaluation for lumps, screening findings, or second opinions',
      'Coordinated multidisciplinary decision-making between breast surgeons and medical oncologists',
      'Tailored preoperative (neoadjuvant) or postoperative therapy sequencing',
      'Integrated post-treatment physiotherapy and psychosocial care',
    ],
    patientExpectations: [
      'Respectful, private consultation environment with space for family participation',
      'Transparent walkthrough of biopsy, imaging, and receptor findings',
      'Long-term survivorship surveillance and preventive follow-up planning',
    ],
    careTeamRoles: ['Breast Surgeons', 'Medical Oncologists', 'Mental Health & Physiotherapy Support'],
    image: '/images/treatment-breast-care.jpg',
    imageAlt: 'Breast specialist communicating empathetically with a patient in a quiet consultation suite (illustrative visual)',
    isIllustrativeMedia: true,
  },
  {
    id: 'breast-surgery',
    title: 'Breast Surgery',
    categoryGroup: 'Surgical & Breast Care',
    route: '/treatments/breast-surgery',
    shortDescription:
      'Precision surgical planning balancing oncological safety, comfort, and aesthetic preservation.',
    overview:
      'Breast Surgery at Renatus Cancer Centre combines oncological rigour with sensitive reconstructive and breast-conserving perspectives—working closely with medical oncology and physiotherapy so surgical recovery is smooth and supported.',
    keyFocusAreas: [
      'Careful surgical evaluation for benign and malignant breast conditions',
      'Breast-conserving surgical planning whenever clinically appropriate',
      'Sentinel node evaluation and coordinated axillary care',
      'Pre-surgical education and structured post-operative physiotherapy',
    ],
    patientExpectations: [
      'Thorough pre-operative explanation of surgical options and recovery expectations',
      'Dedicated pain-comfort and wound-care follow-up protocols',
      'Gentle shoulder mobility and lymphoedema-awareness guidance post-surgery',
    ],
    careTeamRoles: ['Breast Surgeons', 'Medical Oncologists', 'Physiotherapy Team'],
    image: '/images/pillar-clinical-excellence.jpg',
    imageAlt: 'Modern precision surgical consultation and planning environment (illustrative visual)',
    isIllustrativeMedia: true,
  },
  {
    id: 'cancer-prevention',
    title: 'Cancer Prevention',
    categoryGroup: 'Prevention & Supportive Care',
    route: '/cancer-prevention',
    shortDescription:
      'Proactive risk awareness, age-appropriate screening guidance, and early-detection counselling.',
    overview:
      'Early detection and informed lifestyle habits save lives. Our Cancer Prevention initiatives help individuals and families understand screening timelines, hereditary risk cues, and practical preventive habits without fear or confusion.',
    keyFocusAreas: [
      'Structured breast health awareness and self-examination education',
      'Guidance on routine screening intervals based on age and family history',
      'Lifestyle, nutrition, and tobacco/environmental risk counselling',
      'Community outreach workshops and awareness programmes in Pune',
    ],
    patientExpectations: [
      'Non-alarmist, practical risk assessment conversations',
      'Clear guidance on which screening investigations matter at each life stage',
      'Educational resources for families and caregivers',
    ],
    careTeamRoles: ['Medical Oncologists', 'Breast Specialists', 'Clinical Nutritionists'],
    image: '/images/story-awareness-care.jpg',
    imageAlt: 'Family walking together in a sunlit courtyard representing preventive wellbeing (illustrative visual)',
    isIllustrativeMedia: true,
  },
  {
    id: 'nutrition',
    title: 'Nutrition',
    categoryGroup: 'Prevention & Supportive Care',
    route: '/treatments/nutrition-and-supportive-care#nutrition',
    shortDescription:
      'Personalised oncology meal planning to protect strength, tolerance, and healing during care.',
    overview:
      'Nutrition is an active partner in cancer care. Our oncology nutritionists adapt everyday Indian and home-cooked food preferences into practical, gentle nutrition plans that sustain strength through systemic therapy, surgery, and recovery.',
    keyFocusAreas: [
      'Baseline nutritional status assessment prior to chemotherapy or surgery',
      'Tailored guidance for appetite changes, taste shifts, fatigue, or nausea',
      'Balanced protein and hydration strategies rooted in familiar home diets',
      'Post-treatment recovery and preventive weight-balance guidance',
    ],
    patientExpectations: [
      'Realistic, culturally familiar food plans rather than rigid restrictive charts',
      'Ongoing adjustments aligned with each phase of medical or surgical care',
      'Caregiver tips for safe meal preparation and comfort foods',
    ],
    careTeamRoles: ['Clinical Oncology Nutritionists', 'Medical Oncologists'],
    image: '/images/pillar-holistic-healing.jpg',
    imageAlt: 'Sunlit nutrition consultation space inside Renatus Cancer Centre (illustrative visual)',
    isIllustrativeMedia: true,
  },
  {
    id: 'mental-health',
    title: 'Mental Health',
    categoryGroup: 'Prevention & Supportive Care',
    route: '/treatments/nutrition-and-supportive-care#mental-health',
    shortDescription:
      'Confidential emotional and psycho-oncology support for patients, partners, and families.',
    overview:
      'A cancer diagnosis affects far more than the body. Our Mental Health pathway offers compassionate, judgement-free psychological support to help patients and caregivers navigate anxiety, treatment fatigue, family conversations, and survivorship adjustments.',
    keyFocusAreas: [
      'Individual emotional counselling at diagnosis, during therapy, and post-treatment',
      'Support sessions helping caregivers manage stress and communication',
      'Practical grounding techniques for scan anxiety and procedural nervousness',
      'Compassionate survivorship adjustment and confidence rebuilding',
    ],
    patientExpectations: [
      'Private, unhurried conversations tailored to your emotional pace',
      'Family-inclusive guidance when navigating difficult discussions together',
      'Coordinated awareness with your treating physician team',
    ],
    careTeamRoles: ['Mental Health & Psycho-Oncology Support', 'Care Coordination'],
    image: '/images/hero-consultation.jpg',
    imageAlt: 'Quiet, private room for empathetic clinical and emotional support (illustrative visual)',
    isIllustrativeMedia: true,
  },
  {
    id: 'physiotherapy',
    title: 'Physiotherapy',
    categoryGroup: 'Prevention & Supportive Care',
    route: '/treatments/nutrition-and-supportive-care#physiotherapy',
    shortDescription:
      'Gentle oncology rehabilitation restoring mobility, posture, stamina, and daily independence.',
    overview:
      'Tailored physiotherapy helps prevent stiffness, restore functional movement after breast surgery, rebuild energy during medical oncology care, and nurture lasting physical confidence.',
    keyFocusAreas: [
      'Post-breast-surgery shoulder range-of-motion and gentle scar mobility care',
      'Lymphoedema education, preventive movement, and limb comfort monitoring',
      'Fatigue-sensitive pacing and safe strength conditioning during systemic therapy',
      'Guided breathing and posture rehabilitation for everyday comfort',
    ],
    patientExpectations: [
      'Gentle, individually paced movement plans approved alongside your doctor',
      'Clear home-exercise demonstrations for safe daily practice',
      'Progressive milestone reviews focused on comfort and independence',
    ],
    careTeamRoles: ['Oncology Physiotherapists', 'Breast Surgeons'],
    image: '/images/treatment-supportive-rehab.jpg',
    imageAlt: 'Bright physiotherapy and restorative movement space with warm timber accents (illustrative visual)',
    isIllustrativeMedia: true,
  },
];

export const TREATMENT_BY_ID = Object.fromEntries(
  TREATMENTS.map((item) => [item.id, item]),
) as Record<TreatmentItem['id'], TreatmentItem>;
