import { PageHero } from '@/components/common/PageHero';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { ContactSection } from '@/pages/home/ContactSection';

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us | Renatus Cancer Centre, Pune',
    description:
      'Contact Renatus Cancer Centre in Parvati Paytha, Pune. Call 9403319191 or email reception@renatuscentre.com.',
    canonicalPath: '/contact',
  });

  return (
    <>
      <PageHero
        eyebrow="Pune Care Centre"
        title="Contact Renatus Cancer Centre"
        description="Reach our reception desk in Parvati Paytha, Pune for consultation inquiries, second opinions, or location directions."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />
      <ContactSection />
    </>
  );
}
