export interface SearchResultItem {
  id: string;
  title: string;
  category:
    | 'Treatment'
    | 'Clinical Service'
    | 'Specialist'
    | 'Specialty Department'
    | 'Article'
    | 'Event'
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
    snippet: 'Explore consultation suites, private infusion bays, and rehabilitation areas.',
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
    snippet: 'Read verified patient and family experiences at Renatus Cancer Centre.',
    to: '/patient-stories',
  },
  {
    id: 'page-book',
    title: 'Book an Appointment',
    category: 'Page',
    snippet: 'Request an outpatient consultation and reach reception directly on 9403319191.',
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

let cachedIndexPromise: Promise<SearchResultItem[]> | null = null;

async function buildSearchIndex(): Promise<SearchResultItem[]> {
  const [
    { TREATMENTS },
    { HOSPITAL_SERVICES },
    { VERIFIED_DOCTORS },
    { DOCTOR_SPECIALTIES, SPECIALTY_DIRECTORY_META },
    { BLOG_ARTICLES },
    { RENATUS_EVENTS },
    { FAQS },
  ] = await Promise.all([
    import('@/data/treatments'),
    import('@/data/services'),
    import('@/data/doctors'),
    import('@/data/specialties'),
    import('@/data/blogs'),
    import('@/data/events'),
    import('@/data/faq'),
  ]);

  const entries: Array<{ item: SearchResultItem; searchBlob: string }> = [];

  for (const treatment of TREATMENTS) {
    entries.push({
      item: {
        id: `treat-${treatment.id}`,
        title: treatment.title,
        category: 'Treatment',
        snippet: treatment.shortDescription,
        to: treatment.route,
      },
      searchBlob: `${treatment.title} ${treatment.shortDescription} ${treatment.overview} ${treatment.keyFocusAreas.join(' ')}`.toLowerCase(),
    });
  }

  for (const service of HOSPITAL_SERVICES) {
    entries.push({
      item: {
        id: `service-${service.id}`,
        title: service.title,
        category: 'Clinical Service',
        snippet: service.description,
        to: `/#service-${service.id}`,
      },
      searchBlob: `${service.title} ${service.disciplineTag} ${service.description} ${service.highlights.join(' ')}`.toLowerCase(),
    });
  }

  for (const doc of VERIFIED_DOCTORS) {
    entries.push({
      item: {
        id: `doc-${doc.id}`,
        title: doc.name,
        category: 'Specialist',
        snippet: `${doc.roleTitle} · ${doc.qualification}`,
        to: `/experts/${doc.slug}`,
      },
      searchBlob: `${doc.name} ${doc.specialisation} ${doc.specialisationLabel ?? ''} ${doc.roleTitle} ${doc.qualification} ${doc.qualifications?.join(' ') ?? ''} ${doc.clinicalFocus.join(' ')}`.toLowerCase(),
    });
  }

  for (const specialty of DOCTOR_SPECIALTIES) {
    const meta = SPECIALTY_DIRECTORY_META[specialty];
    entries.push({
      item: {
        id: `spec-${specialty}`,
        title: meta.label,
        category: 'Specialty Department',
        snippet: meta.description,
        to: `/experts?specialty=${encodeURIComponent(specialty)}`,
      },
      searchBlob: `${meta.label} ${meta.departmentName} ${meta.description}`.toLowerCase(),
    });
  }

  for (const blog of BLOG_ARTICLES) {
    entries.push({
      item: {
        id: `blog-${blog.id}`,
        title: blog.title,
        category: 'Article',
        snippet: blog.excerpt,
        to: `/blogs/${blog.slug}`,
      },
      searchBlob: `${blog.title} ${blog.category} ${blog.excerpt}`.toLowerCase(),
    });
  }

  for (const evt of RENATUS_EVENTS) {
    const highlightText =
      evt.sessionHighlights?.map((item) => `${item.title} ${item.description}`).join(' ') ?? '';
    const editorialText = evt.editorialStory
      ? `${evt.editorialStory.heroEyebrow} ${evt.editorialStory.heroSubtitle} ${evt.editorialStory.heroSupportingText} ${evt.editorialStory.motto} ${evt.editorialStory.closingHeadline} ${evt.editorialStory.themes.map((t) => `${t.title} ${t.description}`).join(' ')}`
      : '';
    entries.push({
      item: {
        id: `evt-${evt.id}`,
        title: evt.title,
        category: 'Event',
        snippet: evt.shortDescription,
        to: `/events/${evt.slug}`,
      },
      searchBlob: `${evt.title} ${evt.subtitle ?? ''} ${evt.verifiedDate ?? ''} ${evt.category} ${evt.shortDescription} ${evt.location} ${evt.organisedBy ?? ''} ${evt.speaker?.name ?? ''} ${evt.speaker?.designation ?? ''} ${evt.associatedOrganisation ?? ''} ${evt.partners?.join(' ') ?? ''} ${highlightText} ${editorialText}`.toLowerCase(),
    });
  }

  for (const faq of FAQS) {
    entries.push({
      item: {
        id: `faq-${faq.id}`,
        title: faq.question,
        category: 'FAQ',
        snippet: faq.answer,
        to: '/faq',
      },
      searchBlob: `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase(),
    });
  }

  for (const page of STATIC_PAGES) {
    entries.push({
      item: page,
      searchBlob: `${page.title} ${page.snippet}`.toLowerCase(),
    });
  }

  return entries.map((e) => ({ ...e.item, _blob: e.searchBlob })) as SearchResultItem[];
}

export async function searchSiteContent(rawQuery: string): Promise<SearchResultItem[]> {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  if (!cachedIndexPromise) {
    cachedIndexPromise = buildSearchIndex();
  }

  const index = (await cachedIndexPromise) as Array<SearchResultItem & { _blob?: string }>;
  return index
    .filter((entry) => (entry._blob ?? `${entry.title} ${entry.snippet}`.toLowerCase()).includes(query))
    .map(({ _blob: _unused, ...item }) => item);
}
