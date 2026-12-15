import { describe, expect, it } from 'vitest';
import {
  DOCTOR_SPECIALTIES,
  getDoctorsBySpecialty,
  getDoctorsForDepartment,
  PENDING_VERIFICATION_DOCTORS,
  VERIFIED_DOCTORS,
} from '@/data/doctors';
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
    expect(getDoctorsForDepartment('Mental Health').map((d) => d.name)).toEqual([
      'Dr. Parnavi Kherade',
    ]);
    expect(getDoctorsForDepartment('Breast Surgery')).toEqual([]);
    expect(getDoctorsForDepartment('Nutrition')).toEqual([]);
    expect(getDoctorsForDepartment('Physiotherapy')).toEqual([]);
    expect(normalizeBookingDepartment('Psychology')).toBe('Mental Health');
    expect(normalizeBookingDepartment('Breast Surgeons')).toBe('Breast Surgery');
  });
});
