import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { useBooking } from '@/contexts/BookingContext';
import { getDoctorsForDepartment } from '@/data/doctors';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { cn } from '@/utils/cn';
import { useMemo } from 'react';

export function DoctorSelector() {
  const { state, updateFormData, markStepComplete, goToNextStep, goToPreviousStep } = useBooking();
  const { department, doctorId } = state.formData;

  const availableDoctors = useMemo(() => {
    return department ? getDoctorsForDepartment(department) : [];
  }, [department]);

  const handleSelect = (id: string, name: string) => {
    updateFormData({ 
      doctorId: id,
      doctorName: name,
      // Reset date and time when doctor changes
      appointmentDate: undefined,
      appointmentTime: undefined,
      appointmentTime24: undefined,
    });
  };

  const handleContinue = () => {
    if (doctorId) {
      markStepComplete('doctor');
      goToNextStep();
    }
  };

  if (!department) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-center">
        <Info className="mx-auto h-8 w-8 text-amber-600" aria-hidden="true" />
        <p className="mt-3 text-sm text-amber-900">
          Please select a department first
        </p>
      </div>
    );
  }

  if (availableDoctors.length === 0) {
    return (
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-fluid-panel-h2 font-serif font-semibold leading-tight text-navy">
            Choose Doctor
          </h2>
          <p className="text-fluid-body text-muted">
            Department: <span className="font-semibold text-navy">{department}</span>
          </p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-soft-white p-6 text-center sm:p-8">
          <Info className="mx-auto h-10 w-10 text-teal-dark" aria-hidden="true" />
          <h3 className="mt-4 font-serif text-lg font-semibold text-navy">
            Specialist Coordination
          </h3>
          <p className="text-fluid-body mx-auto mt-2 max-w-md leading-relaxed text-muted">
            Individual specialist profiles for {department} are coordinated directly by our reception desk.
            Please continue to select your preferred date and time, and our team will assign the appropriate specialist.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <button
            type="button"
            onClick={goToPreviousStep}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle px-5 py-2.5 text-sm font-medium text-navy hover:bg-soft-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => {
              updateFormData({ 
                doctorId: 'any-available',
                doctorName: 'Any Available Specialist'
              });
              markStepComplete('doctor');
              goToNextStep();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-6 py-2.5 text-sm font-medium text-white hover:bg-teal"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-fluid-panel-h2 font-serif font-semibold leading-tight text-navy">
          Choose Doctor
        </h2>
        <p className="text-fluid-body text-muted">
          Department: <span className="font-semibold text-navy">{department}</span>
        </p>
      </div>

      <div
        className={cn(
          'grid grid-cols-1 gap-4',
          availableDoctors.length === 1
            ? 'max-w-sm'
            : availableDoctors.length === 2
              ? 'sm:grid-cols-2'
              : 'sm:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {availableDoctors.map((doctor) => {
          const isSelected = doctorId === doctor.id;

          return (
            <button
              key={doctor.id}
              type="button"
              onClick={() => handleSelect(doctor.id, doctor.name)}
              className={cn(
                'group relative flex flex-col overflow-hidden rounded-xl border-2 text-left transition-all',
                'hover:border-teal/40 hover:shadow-lg',
                isSelected
                  ? 'border-teal shadow-md'
                  : 'border-border-subtle bg-white'
              )}
            >
              {isSelected && (
                <div className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-teal shadow-md">
                  <CheckCircle2 className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
              )}

              <div className="relative bg-soft-neutral px-4 pt-4">
                <ResponsiveImage
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                  aspectClassName="aspect-[4/4] rounded-lg"
                  imgClassName={doctor.focalPointClass ?? 'object-[50%_12%]'}
                />
              </div>

              <div className="flex flex-col gap-2 p-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
                    {doctor.specialisationLabel || doctor.specialisation}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-tight text-navy">
                    {doctor.name}
                  </h3>
                </div>

                {doctor.qualifications && doctor.qualifications.length > 0 && (
                  <ul className="space-y-0.5 text-xs text-muted">
                    {doctor.qualifications.slice(0, 2).map((qual) => (
                      <li key={qual} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-teal shrink-0" aria-hidden="true" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-1 text-xs text-muted">
                  {doctor.experienceLabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <button
          type="button"
          onClick={goToPreviousStep}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle px-5 py-2.5 text-sm font-medium text-navy hover:bg-soft-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleContinue}
          disabled={!doctorId}
          className={cn(
            'inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all sm:px-6',
            'disabled:cursor-not-allowed disabled:opacity-50',
            doctorId
              ? 'bg-navy text-white hover:bg-teal'
              : 'bg-soft-neutral text-muted'
          )}
        >
          <span>Continue to Date Selection</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
