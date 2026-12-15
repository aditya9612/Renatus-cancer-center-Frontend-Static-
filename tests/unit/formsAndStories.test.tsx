import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppointmentForm } from '@/components/forms/AppointmentForm';
import { ContactForm } from '@/components/forms/ContactForm';
import { getPublishedTestimonials } from '@/data/testimonials';
import { LanguageProvider } from '@/hooks/LanguageProvider';
import { TestimonialsSection } from '@/pages/home/TestimonialsSection';
import PatientStoriesPage from '@/pages/stories/PatientStoriesPage';

function renderWithProviders(ui: React.ReactNode) {
  return render(
    <LanguageProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </LanguageProvider>,
  );
}

describe('Forms & Synchronized Patient Stories', () => {
  it('filters doctors dynamically by department and resets incompatible doctor selection', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AppointmentForm />);

    const deptSelect = screen.getByLabelText(/Department \/ Specialty/i);
    const doctorSelect = screen.getByLabelText(/Preferred Doctor/i) as HTMLSelectElement;

    await user.selectOptions(deptSelect, 'Mental Health');
    expect(screen.getByRole('option', { name: 'Dr. Parnavi Kherade' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Dr. Chakor Vora' })).not.toBeInTheDocument();

    await user.selectOptions(doctorSelect, 'Dr. Parnavi Kherade');
    expect(doctorSelect.value).toBe('Dr. Parnavi Kherade');

    await user.selectOptions(deptSelect, 'Medical Oncology');
    expect(screen.getByRole('option', { name: 'Dr. Chakor Vora' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Dr. Parnavi Kherade' })).not.toBeInTheDocument();
    await waitFor(() => {
      expect(doctorSelect.value).toBe('Any Available Specialist');
    });

    await user.selectOptions(deptSelect, 'Physiotherapy');
    expect(
      screen.getByText(/Individual specialist profiles for Physiotherapy are coordinated/i),
    ).toBeInTheDocument();
  });

  it('submits valid AppointmentForm in honest frontend preview mode with no fake ID', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AppointmentForm initialDepartment="Medical Oncology" />);

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 3);
    const isoDate = `${futureDate.getFullYear()}-${String(futureDate.getMonth() + 1).padStart(2, '0')}-${String(futureDate.getDate()).padStart(2, '0')}`;

    await user.type(screen.getByLabelText(/Patient Name/i), 'Suresh Kulkarni');
    await user.type(screen.getByLabelText(/Mobile Number/i), '9403319191');
    await user.type(screen.getByLabelText(/Email Address/i), 'suresh@example.com');
    await user.type(screen.getByLabelText(/Preferred Date/i), isoDate);
    await user.type(screen.getByLabelText(/Reason for Appointment/i), 'Second opinion visit');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /Prepare Appointment Request/i }));

    expect(
      await screen.findByText(/Please Confirm Directly With Reception/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/DEMO-REN/i)).not.toBeInTheDocument();
  });

  it('submits valid ContactForm in honest frontend preview mode with no fake ID', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ContactForm />);

    await user.type(screen.getByLabelText(/Your Name/i), 'Kavita Patil');
    await user.type(screen.getByLabelText(/Mobile Number/i), '9823012345');
    await user.type(screen.getByLabelText(/Email Address/i), 'kavita@example.com');
    await user.type(screen.getByLabelText(/Subject/i), 'OPD Enquiry');
    await user.type(screen.getByLabelText(/Message/i), 'Looking for appointment availability next week.');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /Prepare Inquiry/i }));

    expect(
      await screen.findByText(/Reach Reception Directly to Complete Your Inquiry/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/DEMO-INQ/i)).not.toBeInTheDocument();
  });

  it('synchronizes homepage TestimonialsSection and PatientStoriesPage with verified testimonials', () => {
    const published = getPublishedTestimonials();
    expect(published.map((t) => t.patientName)).toEqual(['Megha Naik', 'Hima Prasanth']);

    const { unmount } = renderWithProviders(<TestimonialsSection />);
    expect(screen.getByText('Megha Naik')).toBeInTheDocument();
    unmount();

    renderWithProviders(<PatientStoriesPage />);
    expect(screen.getByText('Megha Naik')).toBeInTheDocument();
    expect(screen.getByText('Hima Prasanth')).toBeInTheDocument();
    expect(screen.queryByText(/Sunita R\./i)).not.toBeInTheDocument();
  });
});
