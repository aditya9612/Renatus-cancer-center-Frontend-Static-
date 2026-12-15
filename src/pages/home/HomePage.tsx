import { ENV } from '@/config/environment';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AboutRenatusSection } from '@/pages/home/AboutRenatusSection';
import { ContactSection } from '@/pages/home/ContactSection';
import { EventsSection } from '@/pages/home/EventsSection';
import { ExpertsSection } from '@/pages/home/ExpertsSection';
import { FaqSection } from '@/pages/home/FaqSection';
import { HeroSection } from '@/pages/home/HeroSection';
import { PatientJourneySection } from '@/pages/home/PatientJourneySection';
import { TestimonialsSection } from '@/pages/home/TestimonialsSection';
import { TreatmentsShowcaseSection } from '@/pages/home/TreatmentsShowcaseSection';

const MEDICAL_CLINIC_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: HOSPITAL_INFO.name,
  url: ENV.siteUrl,
  telephone: HOSPITAL_INFO.phoneInternational,
  email: HOSPITAL_INFO.email,
  image: `${ENV.siteUrl}/logo/renatus-logo-original.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mitra Mandal Chowk, Saras Baug Road, Opposite Patil Plaza, Mitra Mandal Colony, Parvati Paytha',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411009',
    addressCountry: 'IN',
  },
  medicalSpecialty: ['Oncology', 'Nutrition', 'Physiotherapy', 'Psychology'],
  availableService: [
    'Medical Oncology',
    'Breast Cancer Care',
    'Breast Surgery',
    'Cancer Prevention',
    'Clinical Nutrition',
    'Mental Health & Psycho-Oncology',
    'Oncology Physiotherapy',
  ],
};

const HOME_LOCALIZED_META = {
  mr: {
    title: 'रेनाटस कॅन्सर सेंटर, पुणे | संवेदनशील कर्करोग उपचार व समग्र सहाय्य',
    description:
      'रेनाटस कॅन्सर सेंटर (पुणे) येथे वैद्यकीय ऑन्कोलॉजी, स्तनाचा कर्करोग व शस्त्रक्रिया, कर्करोग प्रतिबंध, आहारतज्ज्ञ, मानसोपचार आणि फिजिओथेरपी सेवा एकत्रित उपलब्ध आहेत.',
  },
  hi: {
    title: 'रेनाटस कैंसर सेंटर, पुणे | संवेदनशील कैंसर देखभाल एवं समग्र चिकित्सा',
    description:
      'रेनाटस कैंसर सेंटर, पुणे में मेडिकल ऑन्कोलॉजी, ब्रेस्ट कैंसर एवं ब्रेस्ट सर्जरी, कैंसर रोकथाम, पोषण, मानसिक स्वास्थ्य और फिजियोथेरेपी सेवाएँ उपलब्ध हैं।',
  },
};

export default function HomePage() {
  useDocumentMeta({
    title: 'Renatus Cancer Centre | Compassionate Oncology Care in Pune',
    description:
      'At Renatus Cancer Centre in Pune, we bring together medical expertise, personalised care and compassionate support to help patients and families navigate their cancer journey.',
    canonicalPath: '/',
    localizedMeta: HOME_LOCALIZED_META,
    structuredData: MEDICAL_CLINIC_SCHEMA,
  });

  return (
    <>
      <HeroSection />
      <AboutRenatusSection />
      <TreatmentsShowcaseSection />
      <ExpertsSection />
      <PatientJourneySection />
      <TestimonialsSection />
      <EventsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
