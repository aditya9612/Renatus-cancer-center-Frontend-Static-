import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  DOCTOR_SPECIALTIES,
  getDoctorsBySpecialty,
  getDoctorsForDepartment,
  PENDING_VERIFICATION_DOCTORS,
  VERIFIED_DOCTORS,
} from '@/data/doctors';
import { IMAGE_MANIFEST } from '@/data/imageManifest';
import { RENATUS_EVENTS } from '@/data/events';
import { EXPERTS_MEGA_MENU, FOOTER_LINKS } from '@/data/navigation';
import { normalizeBookingDepartment } from '@/data/specialties';

const EXPECTED_FIVE_SPECIALTIES = [
  'Medical Oncologists',
  'Breast Surgeons',
  'Psychology',
  'Nutritionists',
  'Physiotherapy',
];

describe('Specialties & Doctor Directory Single Source of Truth', () => {
  it('keeps the exact 5 specialties consistent across doctors, Header mega menu, and Footer', () => {
    expect(DOCTOR_SPECIALTIES).toEqual(EXPECTED_FIVE_SPECIALTIES);

    const headerSpecialtyLabels = EXPERTS_MEGA_MENU.slice(0, 5).map((item) => item.label);
    expect(headerSpecialtyLabels).toEqual(EXPECTED_FIVE_SPECIALTIES);

    const footerSpecialtyLabels = FOOTER_LINKS.experts.slice(1).map((item) => item.label);
    expect(footerSpecialtyLabels).toEqual(EXPECTED_FIVE_SPECIALTIES);
  });

  it('contains only verified doctors with zero demo profiles', () => {
    expect(VERIFIED_DOCTORS.length).toBeGreaterThanOrEqual(2);
    for (const doc of VERIFIED_DOCTORS) {
      expect(doc.isVerified).toBe(true);
      expect(doc.name.toLowerCase()).not.toContain('demo');
      expect(doc.bio.toLowerCase()).not.toContain('illustrative sample');
    }
  });

  it('tracks Dr. Aishwarya Ghule in pending verification without publishing unverified degrees or fake portrait', () => {
    const publishedGhule = VERIFIED_DOCTORS.find((d) => d.name.includes('Ghule'));
    expect(publishedGhule).toBeUndefined();

    const pendingGhule = PENDING_VERIFICATION_DOCTORS.find((d) =>
      d.name.includes('Dr. Aishwarya Ghule'),
    );
    expect(pendingGhule).toBeDefined();
    expect(pendingGhule?.specialisation).toBe('Medical Oncologists');

    const sanaswadiEvent = RENATUS_EVENTS.find(
      (evt) => evt.id === 'evt-cancer-awareness-sanaswadi',
    );
    expect(sanaswadiEvent?.speaker?.name).toBe('Dr. Aishwarya Ghule');
  });

  it('filters doctors correctly by department and normalizes specialty query parameters', () => {
    expect(getDoctorsBySpecialty('Medical Oncologists').map((d) => d.name)).toContain(
      'Dr. Chakor Vora',
    );
    expect(getDoctorsBySpecialty('Psychology').map((d) => d.name)).toContain(
      'Dr. Parnavi Kherade',
    );
    expect(getDoctorsBySpecialty('Nutritionists').map((d) => d.name)).toContain(
      'Purva Sharma',
    );
    expect(getDoctorsForDepartment('Mental Health').map((d) => d.name)).toEqual([
      'Dr. Parnavi Kherade',
    ]);
    expect(getDoctorsForDepartment('Breast Surgery').map((d) => d.name)).toEqual([
      'Dr. Reena Anto Johnson',
    ]);
    expect(getDoctorsForDepartment('Nutrition').map((d) => d.name)).toEqual([
      'Purva Sharma',
    ]);
    expect(getDoctorsForDepartment('Physiotherapy')).toEqual([]);
    expect(normalizeBookingDepartment('Psychology')).toBe('Mental Health');
    expect(normalizeBookingDepartment('Breast Surgeons')).toBe('Breast Surgery');
    expect(normalizeBookingDepartment('Nutritionists')).toBe('Nutrition');
  });

  it('includes Purva Sharma verified portrait image and responsive manifest entry', () => {
    const purva = VERIFIED_DOCTORS.find((doc) => doc.slug === 'purva-sharma');
    expect(purva).toBeDefined();
    expect(purva?.image).toBe('/images/purva-sharma.jpg');
    expect(purva?.specialisation).toBe('Nutritionists');

    const manifestEntry = IMAGE_MANIFEST[purva!.image];
    expect(manifestEntry).toBeDefined();
    expect(manifestEntry.width).toBeGreaterThan(0);
    expect(manifestEntry.height).toBeGreaterThan(0);

    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, purva!.image))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, manifestEntry.webpSrc))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, manifestEntry.avifSrc))).toBe(true);
  });
});
