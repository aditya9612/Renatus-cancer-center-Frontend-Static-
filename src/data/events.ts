import type { EventItem } from '@/types';

export const SURVIVORS_DAY_EVENT_ID = 'evt-cancer-survivors-day-2026';

export const EVENTS_PAGE_COPY = {
  eyebrow: 'Renatus Cancer Centre · Pune',
  heading: 'Events & Activities',
  subtitle:
    'Advancing Cancer Awareness Through Education, Collaboration and Community Initiatives.',
} as const;

export const EVENT_CATEGORIES: Array<'All' | EventItem['category']> = [
  'All',
  'Medical Education',
  'Community Initiative',
];

export const RENATUS_EVENTS: EventItem[] = [
  {
    id: SURVIVORS_DAY_EVENT_ID,
    slug: 'cancer-survivors-day-2026',
    title: "Cancer Survivors' Day 2026",
    subtitle: "June 2026 – A Day We'll Never Forget.",
    category: 'Community Initiative',
    status: 'Completed',
    verifiedDate: 'June 2026',
    organisedBy: 'Renatus Cancer Centre',
    location: 'Pune',
    shortDescription:
      "National Cancer Survivors' Day at Renatus Cancer Centre brought together stories of courage, moments of joy, and a community bound by hope. Through talent, triumphs, and togetherness, we celebrated not just survival, but the spirit of life after cancer.",
    fullDescription: [
      "National Cancer Survivors' Day at Renatus Cancer Centre brought together stories of courage, moments of joy, and a community bound by hope. Through talent, triumphs, and togetherness, we celebrated not just survival, but the spirit of life after cancer.",
      'To every survivor: You inspire us every day. 💜',
    ],
    editorialStory: {
      heroEyebrow: 'RENATUS COMMUNITY | JUNE 2026',
      heroTitle: "Cancer Survivors' Day 2026",
      heroSubtitle: "A Day We'll Never Forget.",
      heroSupportingText: 'Celebrating courage, embracing hope, and honouring every journey.',
      motto: 'Courage. Togetherness. Hope.',
      dedicationLine: 'To every survivor: You inspire us every day.',
      closingHeadline: 'To Every Survivor, You Inspire Us Every Day.',
      closingSubtext: "National Cancer Survivors' Day · June 2026 · Renatus Cancer Centre",
      themes: [
        {
          numberLabel: '01',
          title: 'Courage',
          description: 'Celebrating the strength and resilience of cancer survivors.',
        },
        {
          numberLabel: '02',
          title: 'Togetherness',
          description: 'Bringing survivors, families and the healthcare community together.',
        },
        {
          numberLabel: '03',
          title: 'Hope',
          description: 'Celebrating life, meaningful moments and the spirit of moving forward.',
        },
      ],
    },
    sessionHighlights: [
      {
        id: 'csd-2026-theme-courage',
        numberLabel: '01',
        title: 'Courage',
        description: 'Celebrating the strength and resilience of cancer survivors.',
        iconKey: 'courage',
      },
      {
        id: 'csd-2026-theme-togetherness',
        numberLabel: '02',
        title: 'Togetherness',
        description: 'Bringing survivors, families and the healthcare community together.',
        iconKey: 'togetherness',
      },
      {
        id: 'csd-2026-theme-hope',
        numberLabel: '03',
        title: 'Hope',
        description: 'Celebrating life, meaningful moments and the spirit of moving forward.',
        iconKey: 'hope',
      },
    ],
    highlights: [
      'Stories of courage, moments of joy, and a community bound by hope',
      'Celebrating talent, triumphs, and togetherness',
      'Honouring not just survival, but the spirit of life after cancer',
    ],
    conclusion: {
      eyebrow: 'Courage. Togetherness. Hope.',
      title: 'To Every Survivor, You Inspire Us Every Day.',
      summary:
        "National Cancer Survivors' Day at Renatus Cancer Centre brought together stories of courage, moments of joy, and a community bound by hope.",
      pillars: ['Courage', 'Togetherness', 'Hope'],
    },
    image: '/images/events/cancer-survivors-day-2026-community-group.jpg',
    imageAlt:
      "Group photograph from Cancer Survivors' Day 2026 at Renatus Cancer Centre showing cancer survivors, families, and the Renatus healthcare community gathered together beneath purple and silver balloons",
    imageWidth: 1024,
    imageHeight: 576,
    isPlaceholderCover: false,
    gallery: [
      {
        id: 'csd-2026-community-group',
        title: 'Survivors, Families & Renatus Community Together',
        roleLabel: 'Group Photograph',
        caption:
          'Cancer survivors, families, and the Renatus Cancer Centre team gathered together beneath purple and silver balloons to celebrate resilience, joy, and shared hope.',
        image: '/images/events/cancer-survivors-day-2026-community-group.jpg',
        imageAlt:
          "Group photograph from Cancer Survivors' Day 2026 at Renatus Cancer Centre with survivors, families, and Renatus team members smiling together beside the Renatus Cancer Centre banner",
        width: 1024,
        height: 576,
      },
      {
        id: 'csd-2026-dance-performance',
        title: 'Joyful Dance Performance',
        roleLabel: 'Talent & Celebration',
        caption:
          "A vibrant dance performance bringing rhythm, smiles, and heartfelt celebration to the Cancer Survivors' Day gathering.",
        image: '/images/events/cancer-survivors-day-2026-dance-performance.jpg',
        imageAlt:
          "Two women performing a joyful dance together on stage in front of the National Cancer Survivors' Day purple ribbon backdrop and balloons",
        width: 1024,
        height: 614,
      },
      {
        id: 'csd-2026-musical-performance',
        title: 'Musical Moment on Stage',
        roleLabel: 'Talent Performance',
        caption:
          "Sharing music and uplifting expression in front of the National Cancer Survivors' Day purple ribbon backdrop.",
        image: '/images/events/cancer-survivors-day-2026-musical-performance.jpg',
        imageAlt:
          "Participant singing with a microphone on stage beneath purple and silver balloons in front of the National Cancer Survivors' Day banner and Renatus emblem",
        width: 1024,
        height: 576,
      },
      {
        id: 'csd-2026-joyful-selfie',
        title: 'Smiles, Friendship & Shared Celebration',
        roleLabel: 'Moments of Joy',
        caption:
          'Capturing candid laughter, warmth, and friendship beneath the purple and silver balloons of the celebration.',
        image: '/images/events/cancer-survivors-day-2026-joyful-selfie.jpg',
        imageAlt:
          'Four women smiling warmly and taking a joyful selfie together in front of purple and silver celebration balloons',
        width: 1024,
        height: 621,
      },
      {
        id: 'csd-2026-stories-on-stage',
        title: 'Stories of Courage Shared on Stage',
        roleLabel: 'Community Voices',
        caption:
          'Reflections shared on stage alongside the Renatus team, honouring strength, gratitude, and the spirit of moving forward.',
        image: '/images/events/cancer-survivors-day-2026-stories-on-stage.jpg',
        imageAlt:
          "Participant speaking into a microphone on stage beside a Renatus team member in front of the National Cancer Survivors' Day backdrop",
        width: 1024,
        height: 682,
      },
      {
        id: 'csd-2026-stage-togetherness',
        title: 'Warm Welcomes & Togetherness on Stage',
        roleLabel: 'Community & Care',
        caption:
          'Survivors, families, and healthcare team members coming together in mutual warmth, encouragement, and celebration.',
        image: '/images/events/cancer-survivors-day-2026-stage-togetherness.jpg',
        imageAlt:
          'Warm handshake and welcoming moment on the celebration stage among participants and Renatus team members',
        width: 1024,
        height: 614,
      },
      {
        id: 'csd-2026-audience-warmth',
        title: 'Warmth & Smiles in the Gathering',
        roleLabel: 'Moments of Togetherness',
        caption:
          'Quiet joy and shared togetherness among loved ones and participants gathered to honour every journey.',
        image: '/images/events/cancer-survivors-day-2026-audience-warmth.jpg',
        imageAlt:
          "Warmly smiling couple seated together in the audience during the Cancer Survivors' Day 2026 gathering",
        width: 1024,
        height: 612,
      },
    ],
    isDemoContent: false,
  },
  {
    id: 'evt-cancer-awareness-sanaswadi',
    slug: 'cancer-awareness-early-recognition-sanaswadi',
    title: 'Cancer Awareness and Early Recognition Initiative at Sanaswadi',
    subtitle: 'Led by Dr. Aishwarya Ghule · Medical Oncologist, Renatus Cancer Centre',
    category: 'Community Initiative',
    status: 'Completed',
    organisedBy: 'Renatus Cancer Centre',
    speaker: {
      name: 'Dr. Aishwarya Ghule',
      designation: 'Medical Oncologist, Renatus Cancer Centre',
    },
    location: 'Sanaswadi, near Pune, Maharashtra',
    associatedOrganisation:
      'ArcelorMittal Nippon Steel India Private Limited (CPPL), in association with an NGO',
    partners: [
      'Renatus Cancer Centre',
      'ArcelorMittal Nippon Steel India Pvt. Ltd. (CPPL)',
      'NGO Partner',
    ],
    shortDescription:
      'An interactive cancer awareness and early recognition session conducted by Dr. Aishwarya Ghule, Medical Oncologist, for company workers at ArcelorMittal Nippon Steel India Private Limited (CPPL) in Sanaswadi near Pune, in association with an NGO.',
    fullDescription: [
      'Recently, Dr. Aishwarya Ghule, Medical Oncologist from our team, conducted an interactive session on cancer awareness and early recognition for company workers at Sanaswadi near Pune. The session was organised in association with an NGO at ArcelorMittal Nippon Steel India Private Limited (CPPL).',
      'The program aimed to spread awareness regarding common cancers, their early warning signs, prevention, and the importance of timely medical attention.',
      "Workers often remain unaware of important health-related issues beyond their profession, making such educational initiatives extremely valuable in today's time of rising cancer incidence and increasing chances of cure with early diagnosis.",
    ],
    sessionHighlights: [
      {
        id: 'sanaswadi-highlight-tobacco',
        numberLabel: '01',
        title: 'Tobacco Cessation',
        description:
          'Awareness about tobacco cessation and its major role in cancer prevention.',
        iconKey: 'tobacco',
      },
      {
        id: 'sanaswadi-highlight-cervical',
        numberLabel: '02',
        title: 'Cervical Cancer Vaccination',
        description:
          'Understanding the importance of cervical cancer vaccination.',
        iconKey: 'vaccination',
      },
      {
        id: 'sanaswadi-highlight-screening',
        numberLabel: '03',
        title: 'Early Symptoms and Screening',
        description:
          'Awareness of early cancer symptoms and the importance of timely screening.',
        iconKey: 'screening',
      },
    ],
    highlights: [
      'Tobacco Cessation — Awareness about tobacco cessation and its major role in cancer prevention',
      'Cervical Cancer Vaccination — Understanding the importance of cervical cancer vaccination',
      'Early Symptoms and Screening — Awareness of early cancer symptoms and the importance of timely screening',
    ],
    conclusion: {
      eyebrow: 'Event Conclusion',
      title: 'Enthusiastic Participation & Preventive Health Impact',
      summary:
        'It was a highly engaging and informative session with enthusiastic participation from the attendees, reinforcing the vital importance of community awareness, preventive healthcare education, and early cancer recognition.',
      pillars: [
        'Community Awareness',
        'Preventive Healthcare Education',
        'Early Cancer Recognition',
      ],
    },
    image: '/images/events/sanaswadi-cancer-awareness-session-wide.jpg',
    imageAlt:
      'Wide conference-room photograph showing Dr. Aishwarya Ghule presenting Why Early Cancer Detection Matters to workers at ArcelorMittal Nippon Steel India Private Limited (CPPL) in Sanaswadi',
    imageWidth: 1024,
    imageHeight: 576,
    isPlaceholderCover: false,
    gallery: [
      {
        id: 'sanaswadi-wide-conference-session',
        title: 'Session Presentation & Conference Hall',
        roleLabel: 'Wide Session Photograph',
        caption:
          'Wide conference-room photograph showing Dr. Aishwarya Ghule presenting on “Why Early Cancer Detection Matters?” to seated employees and CPPL team members at Sanaswadi.',
        image: '/images/events/sanaswadi-cancer-awareness-session-wide.jpg',
        imageAlt:
          'Wide view of the conference room at ArcelorMittal Nippon Steel India Sanaswadi with Dr. Aishwarya Ghule presenting at the podium beside the presentation screen and seated CPPL participants',
        width: 1024,
        height: 576,
      },
      {
        id: 'sanaswadi-audience-participation',
        title: 'Audience Attending the Awareness Program',
        roleLabel: 'Audience Photograph',
        caption:
          'Dr. Aishwarya Ghule engaging with company workers and attendees during the interactive cancer awareness and early recognition program in Sanaswadi.',
        image: '/images/events/sanaswadi-cancer-awareness-audience.jpg',
        imageAlt:
          'View from behind the speaker podium showing Dr. Aishwarya Ghule speaking with a microphone to an attentive audience of company workers seated in the Sanaswadi conference hall',
        width: 1024,
        height: 576,
      },
      {
        id: 'sanaswadi-bouquet-recognition',
        title: 'Bouquet Presentation & Recognition',
        roleLabel: 'Recognition Photograph',
        caption:
          'Bouquet presentation and gesture of appreciation to Dr. Aishwarya Ghule for leading the cancer awareness initiative at Sanaswadi.',
        image: '/images/events/sanaswadi-cancer-awareness-bouquet-recognition.jpg',
        imageAlt:
          'Representative wearing an AM/NS India Safety First vest presenting a bouquet of flowers to Dr. Aishwarya Ghule during the recognition moment',
        width: 1024,
        height: 682,
      },
    ],
    isDemoContent: false,
  },
  {
    id: 'evt-early-cancer-recognition-pune',
    slug: 'empowering-general-practitioners-early-cancer-recognition',
    title: 'Empowering General Practitioners in Early Cancer Recognition',
    subtitle: 'A Session Led by Renatus Consultants',
    category: 'Medical Education',
    status: 'Completed',
    location: 'Pune',
    partners: ['Renatus Cancer Centre'],
    shortDescription:
      'An interactive academic session for general practitioners in Pune focusing on early cancer symptom identification, timely clinical evaluation, appropriate referrals, and hands-on breast examination training.',
    fullDescription: [
      'Renatus Cancer Centre recently conducted an interactive academic session for general practitioners in Pune, focusing on the early identification of cancer-related symptoms, timely clinical evaluation, and appropriate oncological referrals.',
      'The discussion emphasized the importance of early detection, multidisciplinary collaboration, and strengthening coordinated patient care within community practice settings. The session also served as a platform for knowledge exchange regarding practical challenges encountered in primary care while managing patients with suspected malignancies.',
    ],
    clinicalDemonstration: {
      eyebrow: 'Clinical Demonstration',
      title: 'Breast Examination Training & Patient Communication',
      paragraphs: [
        'As part of the program, breast surgery expert demonstrated appropriate breast examination techniques using anatomical models, highlighting key clinical do’s and don’ts and emphasizing accurate and systematic examination methods.',
        'Participants engaged in hands-on practice and were further guided on effective patient communication during clinical examination and consultation.',
      ],
      placeholderImage: '/images/events/clinical-demo-placeholder.svg',
      placeholderAlt:
        'Neutral illustrative placeholder indicating the breast examination clinical demonstration photograph is pending upload',
      placeholderNote:
        'Authentic photograph of the hands-on breast examination training with anatomical models will appear here once supplied.',
    },
    highlights: [
      'Early identification of cancer-related symptoms in primary care practice',
      'Timely clinical evaluation and appropriate oncological referrals',
      'Multidisciplinary collaboration and coordinated patient care in community settings',
      'Knowledge exchange on practical challenges when managing suspected malignancies',
      'Hands-on breast examination training with anatomical models and patient communication guidance',
    ],
    image: '/images/events/gp-early-cancer-recognition-hall.jpg',
    webpSrc: '/images/events/gp-early-cancer-recognition-hall.webp',
    avifSrc: '/images/events/gp-early-cancer-recognition-hall.avif',
    webpSrcSet:
      '/images/events/gp-early-cancer-recognition-hall-640w.webp 640w, /images/events/gp-early-cancer-recognition-hall.webp 1024w',
    avifSrcSet:
      '/images/events/gp-early-cancer-recognition-hall-640w.avif 640w, /images/events/gp-early-cancer-recognition-hall.avif 1024w',
    imageAlt:
      'General practitioners seated in a conference hall in Pune listening to a Renatus consultant presenting at the podium during the Early Cancer Recognition awareness session',
    imageWidth: 1024,
    imageHeight: 682,
    isPlaceholderCover: false,
    gallery: [
      {
        id: 'gp-session-main-hall',
        title: 'Interactive Academic Session',
        roleLabel: 'Main Event Photograph',
        caption:
          'General practitioners seated inside the conference hall during the interactive presentation at the podium in Pune.',
        image: '/images/events/gp-early-cancer-recognition-hall.jpg',
        webpSrc: '/images/events/gp-early-cancer-recognition-hall.webp',
        avifSrc: '/images/events/gp-early-cancer-recognition-hall.avif',
        webpSrcSet:
          '/images/events/gp-early-cancer-recognition-hall-640w.webp 640w, /images/events/gp-early-cancer-recognition-hall.webp 1024w',
        avifSrcSet:
          '/images/events/gp-early-cancer-recognition-hall-640w.avif 640w, /images/events/gp-early-cancer-recognition-hall.avif 1024w',
        imageAlt:
          'Audience of general practitioners seated in the conference hall with a presenter at the podium',
        width: 1024,
        height: 682,
      },
      {
        id: 'gp-session-speaker-podium',
        title: 'Consultant Presentation',
        roleLabel: 'Speaker Photograph',
        caption:
          'Renatus consultant presenting from the podium on early cancer recognition, clinical evaluation, and coordinated referrals.',
        image: '/images/events/gp-early-cancer-recognition-speaker.jpg',
        webpSrc: '/images/events/gp-early-cancer-recognition-speaker.webp',
        avifSrc: '/images/events/gp-early-cancer-recognition-speaker.avif',
        webpSrcSet:
          '/images/events/gp-early-cancer-recognition-speaker-640w.webp 640w, /images/events/gp-early-cancer-recognition-speaker.webp 1024w',
        avifSrcSet:
          '/images/events/gp-early-cancer-recognition-speaker-640w.avif 640w, /images/events/gp-early-cancer-recognition-speaker.avif 1024w',
        imageAlt:
          'Woman presenter in a white outfit speaking at the conference podium during the early cancer recognition session in Pune',
        width: 1024,
        height: 947,
      },
      {
        id: 'gp-session-aoi-group',
        title: 'Faculty & Organisers Together',
        roleLabel: 'Group Photograph',
        caption:
          'Participating clinicians and programme organisers standing together beneath the AOI Pune Branch banner.',
        image: '/images/events/gp-early-cancer-recognition-team-aoi.jpg',
        webpSrc: '/images/events/gp-early-cancer-recognition-team-aoi.webp',
        avifSrc: '/images/events/gp-early-cancer-recognition-team-aoi.avif',
        webpSrcSet:
          '/images/events/gp-early-cancer-recognition-team-aoi-640w.webp 640w, /images/events/gp-early-cancer-recognition-team-aoi.webp 1024w',
        avifSrcSet:
          '/images/events/gp-early-cancer-recognition-team-aoi-640w.avif 640w, /images/events/gp-early-cancer-recognition-team-aoi.avif 1024w',
        imageAlt:
          'Team of clinicians and organisers standing together below the AOI Pune Branch banner',
        width: 1024,
        height: 682,
      },
      {
        id: 'gp-session-award-recognition',
        title: 'Academic Recognition',
        roleLabel: 'Recognition Photograph',
        caption:
          'Award presentation between the participating clinician and representative in appreciation of the academic collaboration.',
        image: '/images/events/gp-early-cancer-recognition-award.jpg',
        webpSrc: '/images/events/gp-early-cancer-recognition-award.webp',
        avifSrc: '/images/events/gp-early-cancer-recognition-award.avif',
        webpSrcSet:
          '/images/events/gp-early-cancer-recognition-award-640w.webp 640w, /images/events/gp-early-cancer-recognition-award.webp 1024w',
        avifSrcSet:
          '/images/events/gp-early-cancer-recognition-award-640w.avif 640w, /images/events/gp-early-cancer-recognition-award.avif 1024w',
        imageAlt:
          'Award plaque presentation between a woman clinician and male representative during the academic event in Pune',
        width: 1024,
        height: 1024,
      },
    ],
    isDemoContent: false,
  },
  {
    id: 'evt-blood-donation-camp-2026',
    slug: 'together-for-a-cause-blood-donation-camp-2026',
    title: 'Together for a Cause: Blood Donation Camp 2026',
    subtitle: 'In Association with Irya Foundation and Jan Kalyan Blood Bank',
    category: 'Community Initiative',
    status: 'Completed',
    verifiedDate: '15th March 2026',
    organisedBy: 'Renatus Cancer Centre',
    location: 'Pune',
    associatedOrganisation: 'Irya Foundation and Jan Kalyan Blood Bank',
    partners: ['Renatus Cancer Centre', 'Irya Foundation', 'Jan Kalyan Blood Bank'],
    shortDescription:
      'Renatus Cancer Centre, in association with Irya Foundation and Jan Kalyan Blood Bank, successfully organised a Blood Donation Camp on 15th March 2026.',
    fullDescription: [
      'Renatus Cancer Centre, in association with Irya Foundation and Jan Kalyan Blood Bank, successfully organised a Blood Donation Camp on 15th March 2026.',
      'The initiative stood as a testament to compassion, social responsibility, and the collective commitment towards saving lives through voluntary blood donation.',
    ],
    sessionHighlights: [
      {
        id: 'bdc-2026-voluntary-donation',
        numberLabel: '01',
        title: 'Voluntary Blood Donation',
        description:
          'Advancing the collective commitment towards saving lives through safe, compassionate voluntary blood donation.',
        iconKey: 'donation',
      },
      {
        id: 'bdc-2026-social-responsibility',
        numberLabel: '02',
        title: 'Social Responsibility',
        description:
          'Reflecting shared compassion and civic commitment between Renatus Cancer Centre, Irya Foundation, and Jan Kalyan Blood Bank.',
        iconKey: 'responsibility',
      },
      {
        id: 'bdc-2026-community-participation',
        numberLabel: '03',
        title: 'Community Participation',
        description:
          'Uniting generous donors, dedicated volunteers, and supporters around a meaningful humanitarian cause.',
        iconKey: 'community',
      },
    ],
    highlights: [
      'Organised on 15th March 2026 by Renatus Cancer Centre in association with Irya Foundation and Jan Kalyan Blood Bank',
      'Standing as a testament to compassion, social responsibility, and community participation',
      'Advancing the collective commitment towards saving lives through voluntary blood donation',
      'Made meaningful by generous donors, dedicated volunteers, and supporters',
    ],
    conclusion: {
      eyebrow: 'Heartfelt Gratitude · 15th March 2026',
      title: 'Together, We Make a Difference.',
      summary:
        'We extend our heartfelt gratitude to all the generous donors, dedicated volunteers, and supporters whose invaluable contribution made this noble cause a meaningful success.',
      pillars: ['Generous Donors', 'Dedicated Volunteers', 'Supporters & Partners'],
    },
    image: '/images/events/blood-donation-camp-2026-unity.jpg',
    imageAlt:
      'Medical professionals, volunteers, and a voluntary donor gathered inside the Blood Donation Camp room with red blood donation chairs, folding their hands together in gratitude',
    imageWidth: 1024,
    imageHeight: 512,
    isPlaceholderCover: false,
    gallery: [
      {
        id: 'bdc-2026-unity',
        title: 'Medical Team, Volunteers & Donor Participation',
        roleLabel: 'Camp Unity & Gratitude',
        caption:
          'Medical professionals, volunteers, and a voluntary donor folding their hands together in shared gratitude during the Blood Donation Camp organised on 15th March 2026.',
        image: '/images/events/blood-donation-camp-2026-unity.jpg',
        imageAlt:
          'Medical professionals in white coats, camp volunteers, and a donor resting on a red blood donation recliner chair with hands folded together in gratitude',
        width: 1024,
        height: 512,
      },
      {
        id: 'bdc-2026-screening-desk',
        title: 'Sample Collection & Blood Bank Care Desk',
        roleLabel: 'Camp Operations & Participation',
        caption:
          'Clinical staff and Blood Bank volunteers coordinating donor screening and sample collection at the registration desk, while voluntary donors participate in the adjacent donation room.',
        image: '/images/events/blood-donation-camp-2026-screening-desk.jpg',
        imageAlt:
          'Medical professionals and Blood Bank team volunteers in maroon vests coordinating sample collection tubes and Blood Donation Camp signage with donors visible through the doorway',
        width: 1024,
        height: 682,
      },
      {
        id: 'bdc-2026-appreciation',
        title: 'Certificate of Appreciation & Organising Team',
        roleLabel: 'Collaborative Spirit',
        caption:
          'Organisers, healthcare professionals, and community supporters standing together with the Certificate of Appreciation in recognition of their collective commitment to voluntary blood donation.',
        image: '/images/events/blood-donation-camp-2026-appreciation.jpg',
        imageAlt:
          'Clinicians, organisers, and supporters standing together in front of the blood donation awareness poster while holding a Certificate of Appreciation',
        width: 1002,
        height: 490,
      },
    ],
    isDemoContent: false,
  },
];
