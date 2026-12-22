export type LanguageCode = 'en' | 'mr' | 'hi';

export type TreatmentSlug =
  | 'medical-oncology'
  | 'breast-cancer'
  | 'breast-surgery'
  | 'cancer-prevention'
  | 'nutrition'
  | 'mental-health'
  | 'physiotherapy';

export type DoctorSpecialty =
  | 'Medical Oncologists'
  | 'Breast Surgeons'
  | 'Psychology'
  | 'Nutritionists'
  | 'Physiotherapy';

export interface SpecialtyMetadata {
  id: DoctorSpecialty;
  label: string;
  departmentName: string;
  description: string;
  treatmentRoute: string;
  bookingDepartment: string;
  badge?: string;
}

export interface NavSubItem {
  label: string;
  description: string;
  to: string;
  badge?: string;
}

export interface NavItem {
  labelKey: string;
  fallbackLabel: string;
  to: string;
  megaMenuKey?: 'treatments' | 'experts';
}

export interface TreatmentItem {
  id: TreatmentSlug;
  title: string;
  categoryGroup: 'Core Oncology' | 'Surgical & Breast Care' | 'Prevention & Supportive Care';
  route: string;
  shortDescription: string;
  overview: string;
  keyFocusAreas: string[];
  patientExpectations: string[];
  careTeamRoles: string[];
  image: string;
  imageAlt: string;
}

export interface HospitalServiceItem {
  id: string;
  numberLabel: string;
  disciplineTag: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  bookingDepartment?: string;
  treatmentRoute?: string;
}

export interface DoctorProfile {
  id: string;
  slug: string;
  name: string;
  qualification: string;
  qualifications?: string[];
  specialisation: DoctorSpecialty;
  specialisationLabel?: string;
  roleTitle: string;
  experienceLabel: string;
  languages: string[];
  clinicalFocus: string[];
  consultationDays: string;
  bio: string;
  approachQuote?: string;
  image: string;
  imageAlt: string;
  focalPointClass?: string;
  profileFocalPointClass?: string;
  isVerified: true;
}

export interface PendingDoctorVerificationRecord {
  id: string;
  name: string;
  specialisation: DoctorSpecialty;
  verifiedEventRole?: string;
  sourceReference: string;
  verificationStatus: 'pending-credentials-and-portrait';
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Hospital Interiors' | 'Consultation Areas' | 'Treatment Facilities' | 'Patient Care Areas';
  description: string;
  image: string;
  imageAlt: string;
}

export type TestimonialConsentStatus = 'approved' | 'pending' | 'withdrawn';

export type TestimonialPublicationStatus = 'published' | 'draft' | 'archived';

export interface PatientTestimonialMedia {
  src: string;
  alt: string;
  /**
   * 'portrait' is used exclusively when explicit written patient portrait consent is archived;
   * 'story' renders calm clinical/sanctuary photography without claiming to depict the patient.
   */
  kind: 'portrait' | 'story';
  focalPointClass?: string;
  video?: {
    src?: string;
    durationLabel?: string;
    transcript?: string[];
  };
}

export interface PatientTestimonialItem {
  id: string;
  storyLabel?: string;
  headline: string;
  quote: string;
  patientName?: string;
  authorRole?: string;
  anonymousLabel?: string;
  isAnonymous: boolean;
  treatmentCategory?: string;
  hasTreatmentCategoryConsent: boolean;
  isVerifiedStory?: boolean;
  verifiedLabel?: string;
  media: PatientTestimonialMedia;
  consentStatus: TestimonialConsentStatus;
  publicationStatus: TestimonialPublicationStatus;
  hasPhotoConsent: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Cancer Awareness' | 'Breast Health' | 'Nutrition & Recovery' | 'Emotional Wellbeing';
  publishedDate: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  excerpt: string;
  contentParagraphs: string[];
  keyTakeaways: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface EventGalleryPhoto {
  id: string;
  title: string;
  roleLabel: string;
  caption: string;
  image: string;
  webpSrc?: string;
  avifSrc?: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  imageAlt: string;
  width: number;
  height: number;
}

export interface EventClinicalDemonstration {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export interface EventSpeakerInfo {
  name: string;
  designation: string;
}

export interface EventSessionHighlight {
  id: string;
  numberLabel: string;
  title: string;
  description: string;
  iconKey?:
    | 'tobacco'
    | 'vaccination'
    | 'screening'
    | 'donation'
    | 'responsibility'
    | 'community'
    | 'courage'
    | 'togetherness'
    | 'hope';
}

export interface EventConclusion {
  eyebrow?: string;
  title: string;
  summary: string;
  pillars: string[];
}

export interface EventEditorialTheme {
  numberLabel: string;
  title: string;
  description: string;
}

export interface EventEditorialStory {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroSupportingText: string;
  motto: string;
  dedicationLine: string;
  closingHeadline: string;
  closingSubtext: string;
  themes: EventEditorialTheme[];
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: 'Medical Education' | 'Community Initiative';
  status: 'Completed' | 'Past Highlight';
  verifiedDate?: string;
  organisedBy?: string;
  speaker?: EventSpeakerInfo;
  location: string;
  associatedOrganisation?: string;
  partners?: string[];
  shortDescription: string;
  fullDescription: string[];
  editorialStory?: EventEditorialStory;
  clinicalDemonstration?: EventClinicalDemonstration;
  sessionHighlights?: EventSessionHighlight[];
  highlights: string[];
  conclusion?: EventConclusion;
  image: string;
  webpSrc?: string;
  avifSrc?: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  gallery?: EventGalleryPhoto[];
}

export interface FaqItem {
  id: string;
  category: 'Appointments' | 'Hospital Services' | 'Specialists' | 'Consultation Procedures';
  question: string;
  answer: string;
}
