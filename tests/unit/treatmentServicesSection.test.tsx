import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { HOSPITAL_SERVICES } from '@/data/services';
import { TreatmentsShowcaseSection } from '@/pages/home/TreatmentsShowcaseSection';

describe('Homepage Treatments & Clinical Services Cards', () => {
  it('shows label, heading, two-line description, Read More, and Pathway Details by default, and toggles remaining content cleanly', async () => {
    const user = userEvent.setup();
    const chemo = HOSPITAL_SERVICES[0];

    render(
      <MemoryRouter>
        <ServiceCard service={chemo} />
      </MemoryRouter>,
    );

    const card = document.getElementById(`service-${chemo.id}`) as HTMLElement;
    expect(card).toBeInTheDocument();

    // Label, heading, image, and clamped two-line description are visible
    expect(within(card).getByText(chemo.numberLabel)).toBeInTheDocument();
    expect(within(card).getByText(chemo.disciplineTag)).toBeInTheDocument();
    expect(within(card).getByRole('heading', { name: chemo.title })).toBeInTheDocument();
    expect(within(card).getByRole('img', { name: chemo.imageAlt })).toBeInTheDocument();

    const description = within(card).getByText(chemo.description);
    expect(description.className).toContain('line-clamp-2');

    // Read More and Pathway Details are both visible and properly wired
    const readMoreBtn = within(card).getByRole('button', {
      name: new RegExp(`Read more about ${chemo.title}`, 'i'),
    });
    expect(readMoreBtn).toHaveAttribute('aria-expanded', 'false');

    const pathwayLink = within(card).getByRole('link', { name: /Pathway Details/i });
    expect(pathwayLink).toHaveAttribute('href', chemo.treatmentRoute);

    // Remaining content is collapsed and non-tabbable until expanded
    const panel = document.getElementById(`service-details-${chemo.id}`) as HTMLElement;
    expect(panel).toHaveAttribute('data-open', 'false');
    expect(panel).toHaveAttribute('aria-hidden', 'true');
    const hiddenBookingLink = within(panel).getByRole('link', {
      name: /Request Consultation/i,
      hidden: true,
    });
    expect(hiddenBookingLink).toHaveAttribute('tabindex', '-1');

    // Expand via Read More
    await user.click(readMoreBtn);

    expect(readMoreBtn).toHaveAttribute('aria-expanded', 'true');
    expect(readMoreBtn).toHaveTextContent('Read Less');
    expect(description.className).not.toContain('line-clamp-2');
    expect(panel).toHaveAttribute('data-open', 'true');
    expect(panel).toHaveAttribute('aria-hidden', 'false');

    for (const highlight of chemo.highlights) {
      expect(within(panel).getByText(highlight)).toBeInTheDocument();
    }

    const activeBookingLink = within(panel).getByRole('link', { name: /Request Consultation/i });
    expect(activeBookingLink).not.toHaveAttribute('tabindex', '-1');
    expect(activeBookingLink).toHaveAttribute(
      'href',
      `/book-appointment?department=${encodeURIComponent(chemo.bookingDepartment!)}`,
    );

    // Pathway Details remains visible alongside Read Less
    expect(within(card).getByRole('link', { name: /Pathway Details/i })).toBeInTheDocument();

    // Collapse back via Read Less
    await user.click(readMoreBtn);
    expect(readMoreBtn).toHaveAttribute('aria-expanded', 'false');
    expect(readMoreBtn).toHaveTextContent('Read More');
    expect(description.className).toContain('line-clamp-2');
    expect(panel).toHaveAttribute('data-open', 'false');
    expect(panel).toHaveAttribute('aria-hidden', 'true');
  });

  it('prevents collapsed row partners from stretching awkwardly when one card expands and works with category filters', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <TreatmentsShowcaseSection />
      </MemoryRouter>,
    );

    const chemoCard = document.getElementById('service-chemotherapy-daycare') as HTMLElement;
    const immunoCard = document.getElementById('service-immunotherapy') as HTMLElement;

    expect(chemoCard.className).toContain('h-full');
    expect(immunoCard.className).toContain('h-full');

    const chemoToggle = within(chemoCard).getByRole('button', {
      name: /Read more about Chemotherapy Daycare Services/i,
    });
    await user.click(chemoToggle);

    // Expanded card stays stretchable while collapsed row partner avoids blank whitespace stretch
    expect(chemoCard.className).toContain('h-full');
    expect(immunoCard.className).toContain('md:self-start');

    // Expanding the partner restores balanced row alignment
    const immunoToggle = within(immunoCard).getByRole('button', {
      name: /Read more about Immunotherapy/i,
    });
    await user.click(immunoToggle);
    expect(immunoCard.className).toContain('h-full');

    // Filtering still preserves Read More & Pathway Details across filtered services
    await user.click(screen.getByRole('button', { name: 'Supportive Oncology' }));
    const physioCard = document.getElementById('service-onco-physiotherapy') as HTMLElement;
    expect(physioCard).toBeInTheDocument();
    expect(within(physioCard).getByRole('button', { name: /Read more/i })).toBeInTheDocument();
    expect(within(physioCard).getByRole('link', { name: /Pathway Details/i })).toHaveAttribute(
      'href',
      '/treatments/nutrition-and-supportive-care#physiotherapy',
    );
  });
});
