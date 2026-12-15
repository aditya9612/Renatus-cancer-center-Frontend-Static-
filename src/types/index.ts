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
  | 'Nutritionists';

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
  isIllustrativeMedia: boolean;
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
  isDemoProfile: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Hospital Interiors' | 'Consultation Areas' | 'Treatment Facilities' | 'Patient Care Areas';
  description: string;
  image: string;
  imageAlt: string;
  isIllustrativePlaceholder: true;
}

export interface PatientStoryItem {
  id: string;
  title: string;
  patientFirstName: string;
  careContext: string;
  storyType: 'Patient Story' | 'Video Testimonial' | 'Family Experience';
  quote: string;
  narrative: string;
  videoDuration?: string;
  videoTranscript?: string[];
  image: string;
  imageAlt: string;
  isDemoContent: true;
}

export type TestimonialConsentStatus = 'approved' | 'pending' | 'withdrawn';

export type TestimonialPublicationStatus = 'published' | 'draft' | 'archived';

export interface PatientTestimonialMedia {
  src: string;
  alt: string;
  /**
   * 'portrait' is used exclusively when explicit written patient portrait consent is archived;
   * 'story' renders atmospheric clinical/sanctuary story photography without claiming to depict the patient.
   */
  kind: 'portrait' | 'story';
  /** Optional Tailwind object-position class for editorial framing, e.g. 'object-[50%_25%]'. */
  focalPointClass?: string;
  /** Optional consented video testimonial asset and/or accessible transcript. */
  video?: {
    src?: string;
    durationLabel?: string;
    transcript?: string[];
  };
}

export interface PatientTestimonialItem {
  id: string;
  /** Small editorial category label shown above the headline (defaults to 'PATIENT STORY'). */
  storyLabel?: string;
  /** Large emotional editorial pull-heading faithful to the patient's verified words. */
  headline: string;
  /** Verbatim patient or family feedback. */
  quote: string;
  /** Approved display name (hidden automatically when isAnonymous is true). */
  patientName?: string;
  /** Relationship or attribution subtitle (e.g. 'Patient' or 'Family Caregiver'). */
  authorRole?: string;
  /** Display label used when isAnonymous is true (defaults to 'Anonymous Patient'). */
  anonymousLabel?: string;
  /** Marks whether this testimonial uses privacy-protected anonymous display. */
  isAnonymous: boolean;
  /** Optional treatment category (rendered ONLY when hasTreatmentCategoryConsent is true). */
  treatmentCategory?: string;
  /** Must be explicitly true before displaying treatmentCategory publicly. */
  hasTreatmentCategoryConsent: boolean;
  /** Optional verified story label (rendered ONLY when isVerifiedStory is true). */
  isVerifiedStory?: boolean;
  verifiedLabel?: string;
  /** Story photograph or patient-approved portrait. */
  media: PatientTestimonialMedia;
  /** Consent governance managed outside public UI presentation. */
  consentStatus: TestimonialConsentStatus;
  /** Publication governance managed outside public UI presentation. */
  publicationStatus: TestimonialPublicationStatus;
  /** Must be explicitly true before rendering a personal portrait ('portrait'). */
  hasPhotoConsent: boolean;
  /** Marks non-production layout preview data used strictly in development fallback. */
  isDevelopmentSample?: boolean;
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
  isDemoContent: true;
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
  placeholderImage?: string;
  placeholderAlt?: string;
  placeholderNote?: string;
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
  /** Displayed strictly when an event date is explicitly verified. */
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
  isPlaceholderCover?: boolean;
  placeholderNotice?: string;
  gallery?: EventGalleryPhoto[];
  isDemoContent: boolean;
}

export interface FaqItem {
  id: string;
  category: 'Appointments' | 'Hospital Services' | 'Specialists' | 'Consultation Procedures';
  question: string;
  answer: string;
}

export interface AppointmentRequestPayload {
  patientName: string;
  mobileNumber: string;
  email: string;
  preferredDepartment: string;
  preferredDoctor: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  privacyConsent: boolean;
}

export interface AppointmentSubmissionResult {
  referenceId: string;
  submittedAt: string;
  isDemoSubmission: true;
  payload: AppointmentRequestPayload;
}

export interface ContactInquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

export interface ContactSubmissionResult {
  referenceId: string;
  submittedAt: string;
  isDemoSubmission: true;
}
