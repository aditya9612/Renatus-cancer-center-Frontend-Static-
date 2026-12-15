import type { BlogArticle } from '@/types';

export const BLOG_CATEGORIES: Array<'All' | BlogArticle['category']> = [
  'All',
  'Cancer Awareness',
  'Breast Health',
  'Nutrition & Recovery',
  'Emotional Wellbeing',
];

export const DEMO_BLOGS: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'understanding-early-breast-screening-and-awareness',
    title: 'Understanding Breast Health: When Routine Evaluation Matters Most',
    category: 'Breast Health',
    publishedDate: 'November 2026 · Demo Article',
    readTime: '5 min read',
    authorName: 'Renatus Editorial Care Desk (Demo)',
    authorRole: 'Breast Care & Cancer Prevention Education',
    excerpt:
      'Knowing what changes to observe—and why calm, timely evaluation brings reassurance—empowers women and families to act early without panic.',
    contentParagraphs: [
      'Breast awareness begins with familiarity rather than fear. Most breast changes evaluated in outpatient clinics turn out to be benign, yet timely assessment remains the surest pathway to either prompt reassurance or early, highly treatable care.',
      'Warning cues worth discussing promptly with a clinician include any new lump or focal thickening, skin dimpling, persistent nipple discharge, or unexplained asymmetry. Scheduling an evaluation early allows imaging and clinical examination to be performed calmly.',
      'At Renatus Cancer Centre, breast consultations combine unhurried physical assessment with clear explanation of recommended next steps—connecting patients smoothly with Breast Surgery, Medical Oncology, and supportive teams whenever needed.',
    ],
    keyTakeaways: [
      'Most evaluated breast lumps are non-cancerous, making calm early checks worthwhile.',
      'Combine monthly self-familiarity with age-appropriate clinical and imaging reviews.',
      'Bring prior mammography or ultrasound reports to any consultation for comparison.',
    ],
    image: '/images/treatment-breast-care.jpg',
    imageAlt: 'Compassionate breast care consultation editorial visual (illustrative demo)',
    featured: true,
    isDemoContent: true,
  },
  {
    id: 'blog-2',
    slug: 'practical-nutrition-during-medical-oncology-care',
    title: 'Everyday Home Nutrition During Medical Oncology Treatment',
    category: 'Nutrition & Recovery',
    publishedDate: 'November 2026 · Demo Article',
    readTime: '4 min read',
    authorName: 'Renatus Clinical Nutrition Desk (Demo)',
    authorRole: 'Oncology Nutrition Guidance',
    excerpt:
      'How small, protein-rich home meals, gentle hydration, and flexible meal timing help sustain energy through systemic cancer therapies.',
    contentParagraphs: [
      'Maintaining nourishment during systemic oncology therapy rarely requires exotic ingredients or strict elimination diets. Instead, consistency—small frequent meals, adequate fluids, and gentle protein sources—helps protect muscle strength and treatment tolerance.',
      'Taste alterations or mild nausea can shift preferences from week to week. Warm, mildly spiced home staples such as dal soups, soft khichdi, curd preparations, paneer, eggs, or blended smoothies often work well when appetites dip.',
      'Always share supplements or herbal remedies with your medical oncologist and clinical nutritionist so every element of your diet remains safely aligned with ongoing care.',
    ],
    keyTakeaways: [
      'Focus on five to six gentle mini-meals instead of forcing large plates.',
      'Prioritise hydration throughout the day with water, broths, or buttermilk.',
      'Consult an oncology nutritionist before starting unprescribed supplements.',
    ],
    image: '/images/pillar-holistic-healing.jpg',
    imageAlt: 'Calm oncology nutrition consultation room (illustrative demo)',
    isDemoContent: true,
  },
  {
    id: 'blog-3',
    slug: 'why-mental-health-matters-in-cancer-recovery',
    title: 'Caring for Emotional Wellbeing Alongside Physical Treatment',
    category: 'Emotional Wellbeing',
    publishedDate: 'October 2026 · Demo Article',
    readTime: '4 min read',
    authorName: 'Renatus Supportive Care Desk (Demo)',
    authorRole: 'Mental Health & Caregiver Guidance',
    excerpt:
      'Anxiety around scans, waiting periods, and family roles is natural—learn how structured emotional support steadies both patients and caregivers.',
    contentParagraphs: [
      'Emotional strain often peaks during waiting periods—waiting for biopsy reports, awaiting scan reviews, or adjusting after active treatment finishes. Recognising these reactions as normal removes needless self-pressure.',
      'Dedicated mental health support within an oncology centre provides a confidential space where neither patient nor caregiver has to "stay strong" for everyone else. Simple pacing habits and transparent doctor communication meaningfully ease uncertainty.',
      'Family members benefit equally when given guidance on listening gently, dividing practical caregiving tasks, and preserving everyday moments of normalcy.',
    ],
    keyTakeaways: [
      'Scan anxiety and emotional fatigue are common and valid experiences.',
      'Confidential counselling supports caregivers alongside patients.',
      'Write down top three questions before doctor appointments to feel grounded.',
    ],
    image: '/images/hero-consultation.jpg',
    imageAlt: 'Empathetic doctor-patient conversation in private suite (illustrative demo)',
    isDemoContent: true,
  },
  {
    id: 'blog-4',
    slug: 'gentle-physiotherapy-after-breast-surgery',
    title: 'Restoring Shoulder Mobility & Comfort After Breast Surgery',
    category: 'Cancer Awareness',
    publishedDate: 'October 2026 · Demo Article',
    readTime: '5 min read',
    authorName: 'Renatus Rehabilitation Desk (Demo)',
    authorRole: 'Oncology Physiotherapy Team',
    excerpt:
      'Early, supervised movement protects shoulder flexibility, reduces stiffness, and builds awareness around post-surgical limb care.',
    contentParagraphs: [
      'After breast surgery, many patients naturally guard their arm out of concern for stitches or soreness. Over weeks, however, avoiding gentle movement can contribute to shoulder tightness and upper-back discomfort.',
      'When introduced at the timing cleared by your breast surgeon, guided physiotherapy exercises restore natural reach gradually—helping everyday actions like combing hair or dressing feel comfortable again.',
      'Physiotherapists also educate patients on early signs of swelling and practical skin-care and movement habits that promote long-term limb wellness.',
    ],
    keyTakeaways: [
      'Start gentle post-operative mobility only when cleared by your surgeon.',
      'Consistent short sessions are safer and more effective than sudden stretching.',
      'Early lymphoedema awareness protects long-term arm comfort.',
    ],
    image: '/images/treatment-supportive-rehab.jpg',
    imageAlt: 'Light-filled physiotherapy rehabilitation room (illustrative demo)',
    isDemoContent: true,
  },
];
