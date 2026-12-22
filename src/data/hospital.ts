export const HOSPITAL_INFO = {
  name: 'Renatus Cancer Centre',
  shortName: 'Renatus',
  city: 'Pune',
  phoneDisplay: '9403319191',
  phoneInternational: '+91 94033 19191',
  phoneHref: 'tel:+919403319191',
  whatsappHref: 'https://wa.me/919403319191',
  email: 'reception@renatuscentre.com',
  emailHref: 'mailto:reception@renatuscentre.com',
  addressLine1: 'Mitra Mandal Chowk, Saras Baug Road, Opposite Patil Plaza,',
  addressLine2: 'Mitra Mandal Colony, Parvati Paytha, Pune, Maharashtra 411009.',
  fullAddress:
    'Mitra Mandal Chowk, Saras Baug Road, Opposite Patil Plaza, Mitra Mandal Colony, Parvati Paytha, Pune, Maharashtra 411009.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mitra+Mandal+Chowk+Saras+Baug+Road+Opposite+Patil+Plaza+Pune+411009',
  openStreetMapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=73.845%2C18.492%2C73.865%2C18.506&layer=mapnik&marker=18.499%2C73.855',
  visitingHoursNote:
    'OPD consultation timings and specialist slots are confirmed directly by our reception desk on 9403319191.',
} as const;

export const OPD_SCHEDULE_POLICY = {
  preferredTimeWindows: [
    'Morning (09:30 AM – 12:30 PM)',
    'Afternoon (01:30 PM – 04:00 PM)',
    'Late Afternoon (04:00 PM – 06:30 PM)',
  ],
  confirmationDisclaimer:
    'Selected dates and time windows indicate your preference only and require confirmation from our reception desk based on specialist OPD schedules.',
} as const;

export const EMERGENCY_GUIDANCE = {
  eyebrow: 'Urgent & Emergency Medical Care',
  title: 'Do Not Use Online Forms for Emergencies',
  summary:
    'Online appointment and inquiry forms are intended only for planned outpatient consultations and are not monitored for emergency medical triage.',
  actionPoints: [
    'If you experience severe breathlessness, chest pain, uncontrolled bleeding, sudden neurological symptoms, or high fever during chemotherapy, go immediately to the nearest hospital emergency / casualty department or call 108 / 112.',
    'For urgent outpatient oncology coordination with Renatus Cancer Centre, please call our reception desk directly on 9403319191.',
  ],
} as const;

export const FINANCIAL_GUIDANCE = {
  title: 'Transparent Billing & Insurance Documentation',
  summary:
    'Consultation fees, daycare infusion charges, and planned treatment estimates are communicated clearly prior to care. Patients seeking insurance reimbursement paperwork or billing clarification may speak directly with our reception desk on 9403319191.',
} as const;

export const HERO_CONTENT = {
  eyebrow: 'Comprehensive Oncology & Supportive Care · Pune',
  headline: 'Comprehensive Cancer Treatment & Care in Pune',
  description:
    'Expertise with Compassion. Care at Every Step. From cancer prevention and medical oncology to breast surgery, chemotherapy, immunotherapy, and supportive care, we guide patients and families with clarity.',
  primaryCta: 'Book an Appointment',
  secondaryCta: 'Explore Our Treatments',
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'About Renatus Cancer Centre',
  heading: 'An Environment Designed Around Clarity, Dignity, and Steady Guidance.',
  intro:
    'Renatus Cancer Centre in Pune brings medical oncology, dedicated breast cancer and breast surgery pathways, preventive screening guidance, and multidisciplinary supportive care under one calm, accessible roof.',
  mission:
    'To deliver compassionate, evidence-informed cancer care where medical expertise is paired with clear communication and thoughtful emotional, nutritional, and physical support for patients and their families.',
  vision:
    'To stand as a trusted centre of calm clinical excellence in Pune—making comprehensive oncology, prevention awareness, and coordinated supportive care approachable for every family.',
  approach:
    'Rather than navigating fragmented clinics during an overwhelming time, patients are guided step by step—from initial evaluation and multidisciplinary discussion to active treatment, nutrition planning, mental health support, and structured follow-up.',
  whyChoosePoints: [
    'Focused expertise across Medical Oncology, Breast Cancer Care, and Breast Surgery',
    'Integrated Cancer Prevention awareness and early screening guidance',
    'Dedicated Nutrition, Mental Health, and Physiotherapy support pathways',
    'Accessible central Pune location near Saras Baug Road and Mitra Mandal Chowk',
  ],
} as const;

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'excellence',
    title: 'Clinical Excellence',
    description:
      'Evidence-aligned oncology consultations and surgical planning guided by disciplined clinical standards.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'personalised',
    title: 'Personalised Treatment',
    description:
      'Individualised care pathways paced thoughtfully around diagnostic findings, health history, and patient priorities.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'multidisciplinary',
    title: 'Multidisciplinary Care',
    description:
      'Coordinated perspective linking medical oncology, breast surgery, and rehabilitation specialists.',
    iconName: 'Stethoscope',
  },
  {
    id: 'family-support',
    title: 'Patient & Family Support',
    description:
      'Unhurried communication that empowers patients and caregivers with understandable next steps.',
    iconName: 'Users',
  },
  {
    id: 'holistic',
    title: 'Holistic Healing',
    description:
      'Dedicated nutrition, mental health support, and physiotherapy woven directly into recovery care.',
    iconName: 'Sparkles',
  },
] as const;

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    summary: 'Warm reception and unhurried specialist conversation.',
    detail:
      'Your visit begins with a calm review of medical history, current symptoms, and any prior reports so your care team understands both clinical facts and personal concerns.',
  },
  {
    step: '02',
    title: 'Evaluation',
    summary: 'Structured diagnostic review and clinical clarity.',
    detail:
      'Necessary imaging, pathology reviews, or screening evaluations are coordinated clearly, ensuring findings are explained in plain language without unnecessary jargon.',
  },
  {
    step: '03',
    title: 'Treatment Planning',
    summary: 'Personalised multidisciplinary care roadmap.',
    detail:
      'Specialists align across medical oncology, breast surgery, and supportive disciplines to outline recommended options, expected timelines, and nutritional or physical readiness.',
  },
  {
    step: '04',
    title: 'Treatment & Care',
    summary: 'Attentive clinical delivery with holistic support.',
    detail:
      'Throughout medical therapy or surgical care, dedicated nutritionists, mental health support, and physiotherapists stand alongside you to manage comfort and strength.',
  },
  {
    step: '05',
    title: 'Follow-up',
    summary: 'Continued surveillance, recovery, and prevention guidance.',
    detail:
      'Post-treatment care focuses on structured follow-up visits, survivorship physiotherapy, emotional wellbeing, and long-term preventive guidance.',
  },
] as const;
