import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DoctorCard } from '@/components/cards/DoctorCard';
import { VERIFIED_DOCTORS } from '@/data/doctors';
import { LanguageProvider } from '@/hooks/LanguageProvider';
import DoctorDetailPage from '@/pages/doctors/DoctorDetailPage';

describe('Doctor Profiles & Portraits', () => {
  it('renders Purva Sharma card and individual profile page with her portrait and responsive sources', () => {
    const purva = VERIFIED_DOCTORS.find((doc) => doc.slug === 'purva-sharma');
    expect(purva).toBeDefined();

    const { container: cardContainer, unmount } = render(
      <LanguageProvider>
        <MemoryRouter>
          <DoctorCard doctor={purva!} />
        </MemoryRouter>
      </LanguageProvider>,
    );

    const cardImg = screen.getByRole('img', { name: purva!.imageAlt });
    expect(cardImg).toHaveAttribute('src', '/images/purva-sharma.jpg');
    expect(cardImg.className).toContain('object-[50%_18%]');
    expect(cardContainer.querySelector('source[type="image/avif"]')?.getAttribute('srcset')).toContain(
      '/images/purva-sharma-640w.avif',
    );
    expect(cardContainer.querySelector('source[type="image/webp"]')?.getAttribute('srcset')).toContain(
      '/images/purva-sharma-640w.webp',
    );
    unmount();

    const { container: pageContainer } = render(
      <LanguageProvider>
        <MemoryRouter initialEntries={['/experts/purva-sharma']}>
          <Routes>
            <Route path="/experts/:slug" element={<DoctorDetailPage />} />
          </Routes>
        </MemoryRouter>
      </LanguageProvider>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Purva Sharma' })).toBeInTheDocument();
    const profileImg = screen.getByRole('img', { name: purva!.imageAlt });
    expect(profileImg).toHaveAttribute('src', '/images/purva-sharma.jpg');
    expect(profileImg.className).toContain('object-[50%_42%]');
    expect(pageContainer.querySelector('source[type="image/avif"]')?.getAttribute('srcset')).toContain(
      '/images/purva-sharma.avif',
    );
  });
});
