import { DEMO_BLOGS } from '@/data/blogs';
import { DEMO_DOCTORS } from '@/data/doctors';
import { RENATUS_EVENTS } from '@/data/events';
import { FAQS } from '@/data/faq';
import { HOSPITAL_SERVICES } from '@/data/services';
import { TREATMENTS } from '@/data/treatments';

export interface SearchResultItem {
  id: string;
  title: string;
  category:
    | 'Treatment'
    | 'Clinical Service'
    | 'Specialist'
    | 'Specialist (Demo)'
    | 'Blog (Demo)'
    | 'Event'
    | 'Event (Demo)'
    | 'FAQ'
    | 'Page';
  snippet: string;
  to: string;
}

const STATIC_PAGES: SearchResultItem[] = [
  {
    id: 'page-about',
    title: 'About Renatus Cancer Centre',
    category: 'Page',
    snippet: 'Learn about our hospital philosophy, Pune location, and patient-first oncology model.',
    to: '/about',
  },
  {
    id: 'page-mission',
    title: 'Mission & Vision',
    category: 'Page',
    snippet: 'Our commitment to compassionate, evidence-informed oncology and holistic support.',
    to: '/mission-and-vision',
  },
  {
    id: 'page-facilities',
    title: 'Hospital Facilities',
    category: 'Page',
    snippet: 'Explore consultation suites, private infusion bays, and rehabilitation areas (illustrative visuals).',
    to: '/facilities',
  },
  {
    id: 'page-prevention',
    title: 'Cancer Prevention & Screening Guidance',
    category: 'Page',
    snippet: 'Proactive awareness, screening conversations, and healthy living guidance.',
    to: '/cancer-prevention',
  },
  {
    id: 'page-stories',
    title: 'Patient Stories & Experiences',
    category: 'Page',
    snippet: 'Read sample patient and family perspectives highlighting supportive care.',
    to: '/patient-stories',
  },
  {
    id: 'page-book',
    title: 'Book an Appointment',
    category: 'Page',
    snippet: 'Interactive frontend appointment request demonstration form and direct reception contact.',
    to: '/book-appointment',
  },
  {
    id: 'page-contact',
    title: 'Contact Us — Pune Centre',
    category: 'Page',
    snippet: 'Phone 9403319191, reception@renatuscentre.com, Mitra Mandal Chowk, Saras Baug Road, Pune.',
    to: '/contact',
  },
];

export function searchSiteContent(rawQuery: string): SearchResultItem[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const results: SearchResultItem[] = [];

  for (const treatment of TREATMENTS) {
    const haystack = `${treatment.title} ${treatment.shortDescription} ${treatment.overview} ${treatment.keyFocusAreas.join(' ')}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `treat-${treatment.id}`,
        title: treatment.title,
        category: 'Treatment',
        snippet: treatment.shortDescription,
        to: treatment.route,
      });
    }
  }

  for (const service of HOSPITAL_SERVICES) {
    const haystack = `${service.title} ${service.disciplineTag} ${service.description} ${service.highlights.join(' ')}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `service-${service.id}`,
        title: service.title,
        category: 'Clinical Service',
        snippet: service.description,
        to: `/#service-${service.id}`,
      });
    }
  }

  for (const doc of DEMO_DOCTORS) {
    const haystack = `${doc.name} ${doc.specialisation} ${doc.specialisationLabel ?? ''} ${doc.roleTitle} ${doc.experienceLabel} ${doc.qualification} ${doc.qualifications?.join(' ') ?? ''} ${doc.clinicalFocus.join(' ')}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `doc-${doc.id}`,
        title: doc.name,
        category: doc.isDemoProfile ? 'Specialist (Demo)' : 'Specialist',
        snippet: `${doc.roleTitle} · ${doc.qualification}`,
        to: `/experts/${doc.slug}`,
      });
    }
  }

  for (const blog of DEMO_BLOGS) {
    const haystack = `${blog.title} ${blog.category} ${blog.excerpt}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `blog-${blog.id}`,
        title: blog.title,
        category: 'Blog (Demo)',
        snippet: blog.excerpt,
        to: `/blogs/${blog.slug}`,
      });
    }
  }

  for (const evt of RENATUS_EVENTS) {
    const highlightText =
      evt.sessionHighlights?.map((item) => `${item.title} ${item.description}`).join(' ') ?? '';
    const editorialText = evt.editorialStory
      ? `${evt.editorialStory.heroEyebrow} ${evt.editorialStory.heroSubtitle} ${evt.editorialStory.heroSupportingText} ${evt.editorialStory.motto} ${evt.editorialStory.closingHeadline} ${evt.editorialStory.themes.map((t) => `${t.title} ${t.description}`).join(' ')}`
      : '';
    const haystack = `${evt.title} ${evt.subtitle ?? ''} ${evt.verifiedDate ?? ''} ${evt.category} ${evt.shortDescription} ${evt.location} ${evt.organisedBy ?? ''} ${evt.speaker?.name ?? ''} ${evt.speaker?.designation ?? ''} ${evt.associatedOrganisation ?? ''} ${evt.partners?.join(' ') ?? ''} ${highlightText} ${editorialText}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `evt-${evt.id}`,
        title: evt.title,
        category: evt.isDemoContent ? 'Event (Demo)' : 'Event',
        snippet: evt.shortDescription,
        to: `/events/${evt.slug}`,
      });
    }
  }

  for (const faq of FAQS) {
    const haystack = `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `faq-${faq.id}`,
        title: faq.question,
        category: 'FAQ',
        snippet: faq.answer,
        to: '/faq',
      });
    }
  }

  for (const page of STATIC_PAGES) {
    const haystack = `${page.title} ${page.snippet}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push(page);
    }
  }

  return results;
}
