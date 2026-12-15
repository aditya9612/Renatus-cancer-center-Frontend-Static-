import {
  Activity,
  Brain,
  HeartHandshake,
  MapPin,
  Ribbon,
  Scissors,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import type { MarqueeItem } from '@/components/animations/Marquee';
import { Marquee } from '@/components/animations/Marquee';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AboutRenatusSection } from '@/pages/home/AboutRenatusSection';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import { BlogsSection } from '@/pages/home/BlogsSection';
import { ContactSection } from '@/pages/home/ContactSection';
import { EventsSection } from '@/pages/home/EventsSection';
import { ExpertsSection } from '@/pages/home/ExpertsSection';
import { FaqSection } from '@/pages/home/FaqSection';
import { HeroSection } from '@/pages/home/HeroSection';
import { PatientJourneySection } from '@/pages/home/PatientJourneySection';
import { ServicesSection } from '@/pages/home/ServicesSection';
import { TestimonialsSection } from '@/pages/home/TestimonialsSection';
import { TreatmentsSection } from '@/pages/home/TreatmentsSection';
import { TrustStandardsSection } from '@/pages/home/TrustStandardsSection';
import { WhyChooseSection } from '@/pages/home/WhyChooseSection';

const CARE_MARQUEE_ITEMS: MarqueeItem[] = [
  { id: 'med-onc', icon: <Activity className="h-4 w-4" />, label: 'Medical Oncology' },
  { id: 'breast-care', icon: <Ribbon className="h-4 w-4" />, label: 'Breast Cancer Care' },
  { id: 'breast-surg', icon: <Scissors className="h-4 w-4" />, label: 'Breast Surgery' },
  { id: 'prevention', icon: <ShieldCheck className="h-4 w-4" />, label: 'Cancer Prevention' },
  { id: 'nutrition', icon: <Utensils className="h-4 w-4" />, label: 'Clinical Oncology Nutrition' },
  { id: 'mental-health', icon: <Brain className="h-4 w-4" />, label: 'Mental Health & Psycho-Oncology' },
  { id: 'physio', icon: <HeartHandshake className="h-4 w-4" />, label: 'Oncology Physiotherapy' },
  { id: 'pune', icon: <MapPin className="h-4 w-4" />, label: 'Parvati Paytha · Pune' },
];

export default function HomePage() {
  useDocumentMeta({
    title: 'Renatus Cancer Centre | Compassionate Oncology Care in Pune',
    description:
      'At Renatus Cancer Centre in Pune, we bring together medical expertise, personalised care and compassionate support to help patients and families navigate their cancer journey.',
    canonicalPath: '/',
  });

  return (
    <>
      <HeroSection />
      <Marquee
        items={CARE_MARQUEE_ITEMS}
        ariaLabel="Renatus Cancer Centre Confirmed Specialities & Support"
      />
      <AboutRenatusSection />
      <ServicesSection />
      <TreatmentsSection />
      <WhyChooseSection />
      <ExpertsSection />
      <PatientJourneySection />
      <TestimonialsSection />
      <BlogsSection />
      <EventsSection />
      <TrustStandardsSection />
      <FaqSection />
      <AppointmentCtaSection />
      <ContactSection />
    </>
  );
}
