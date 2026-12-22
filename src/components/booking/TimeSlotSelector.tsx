import { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Clock, Loader2, AlertCircle, Info } from 'lucide-react';
import { useBooking } from '@/contexts/BookingContext';
import { 
  getDoctorSchedule, 
  generateDoctorSlots, 
  parseISODate, 
  filterAvailableSlots,
  formatDisplayDate 
} from '@/utils/timeSlots';
import { cn } from '@/utils/cn';
import type { TimeSlot } from '@/types/appointment';

export function TimeSlotSelector() {
  const { state, updateFormData, markStepComplete, goToNextStep, goToPreviousStep } = useBooking();
  const { doctorId, appointmentDate, appointmentTime } = state.formData;

  const [isLoading, setIsLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [error, setError] = useState<string | null>(null);

  const doctorSchedule = useMemo(() => {
    return doctorId ? getDoctorSchedule(doctorId) : null;
  }, [doctorId]);

  useEffect(() => {
    if (!doctorId || !appointmentDate || !doctorSchedule) {
      setAvailableSlots([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    // Simulate API call delay
    const timer = setTimeout(() => {
      try {
        const date = parseISODate(appointmentDate);
        const slots = generateDoctorSlots(date, doctorSchedule);
        const filtered = filterAvailableSlots(slots, appointmentDate);
        
        setAvailableSlots(filtered);
        
        if (filtered.length === 0) {
          setError('No available time slots for this date');
        }
      } catch (err) {
        setError('Failed to load available time slots');
        setAvailableSlots([]);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [doctorId, appointmentDate, doctorSchedule]);

  const handleSlotSelect = (slot: TimeSlot) => {
    updateFormData({
      appointmentTime: slot.time,
      appointmentTime24: slot.time24,
    });
  };

  const handleContinue = () => {
    if (appointmentTime) {
      markStepComplete('time');
      goToNextStep();
    }
  };

  if (!doctorId || !appointmentDate) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-center">
        <Info className="mx-auto h-8 w-8 text-amber-600" aria-hidden="true" />
        <p className="mt-3 text-sm text-amber-900">
          Please select a department, doctor, and date first
        </p>
      </div>
    );
  }

  const morningSlots = availableSlots.filter(slot => {
    const [hours] = slot.time24.split(':').map(Number);
    return hours < 12;
  });

  const afternoonSlots = availableSlots.filter(slot => {
    const [hours] = slot.time24.split(':').map(Number);
    return hours >= 12 && hours < 17;
  });

  const eveningSlots = availableSlots.filter(slot => {
    const [hours] = slot.time24.split(':').map(Number);
    return hours >= 17;
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-fluid-panel-h2 font-serif font-semibold leading-tight text-navy">
          Select Time Slot
        </h2>
        <p className="text-fluid-body text-muted">
          {formatDisplayDate(appointmentDate)}
        </p>
        {appointmentTime && (
          <p className="text-sm font-medium text-teal-dark">
            Selected: {appointmentTime}
          </p>
        )}
      </div>

      <div className="rounded-xl border border-border-subtle bg-white p-5 sm:p-6">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-teal" aria-hidden="true" />
            <p className="mt-4 text-sm text-muted">Loading available time slots...</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-amber-300 bg-amber-50 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-amber-600" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-amber-900">No Available Slots</h3>
            <p className="mt-2 text-sm text-amber-800">{error}</p>
            <p className="mt-3 text-xs text-amber-700">
              Please select a different date or contact reception at{' '}
              <a href="tel:+919403319191" className="font-semibold underline">
                9403319191
              </a>
            </p>
          </div>
        )}

        {!isLoading && !error && availableSlots.length > 0 && (
          <div className="space-y-6">
            {morningSlots.length > 0 && (
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <Clock className="h-4 w-4 text-teal-dark" aria-hidden="true" />
                  <span>Morning (Before 12:00 PM)</span>
                  <span className="text-xs font-normal text-muted">
                    — {morningSlots.length} slot{morningSlots.length !== 1 ? 's' : ''}
                  </span>
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {morningSlots.map((slot) => {
                    const isSelected = appointmentTime === slot.time;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => handleSlotSelect(slot)}
                        className={cn(
                          'rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all',
                          'hover:border-teal/40 hover:bg-teal/5',
                          isSelected
                            ? 'border-teal bg-teal text-white shadow-md'
                            : 'border-border-subtle bg-white text-navy'
                        )}
                        aria-pressed={isSelected}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {afternoonSlots.length > 0 && (
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <Clock className="h-4 w-4 text-teal-dark" aria-hidden="true" />
                  <span>Afternoon (12:00 PM – 5:00 PM)</span>
                  <span className="text-xs font-normal text-muted">
                    — {afternoonSlots.length} slot{afternoonSlots.length !== 1 ? 's' : ''}
                  </span>
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {afternoonSlots.map((slot) => {
                    const isSelected = appointmentTime === slot.time;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => handleSlotSelect(slot)}
                        className={cn(
                          'rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all',
                          'hover:border-teal/40 hover:bg-teal/5',
                          isSelected
                            ? 'border-teal bg-teal text-white shadow-md'
                            : 'border-border-subtle bg-white text-navy'
                        )}
                        aria-pressed={isSelected}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {eveningSlots.length > 0 && (
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <Clock className="h-4 w-4 text-teal-dark" aria-hidden="true" />
                  <span>Evening (After 5:00 PM)</span>
                  <span className="text-xs font-normal text-muted">
                    — {eveningSlots.length} slot{eveningSlots.length !== 1 ? 's' : ''}
                  </span>
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {eveningSlots.map((slot) => {
                    const isSelected = appointmentTime === slot.time;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => handleSlotSelect(slot)}
                        className={cn(
                          'rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all',
                          'hover:border-teal/40 hover:bg-teal/5',
                          isSelected
                            ? 'border-teal bg-teal text-white shadow-md'
                            : 'border-border-subtle bg-white text-navy'
                        )}
                        aria-pressed={isSelected}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="rounded-lg border border-teal/25 bg-teal/5 p-4 text-xs leading-relaxed text-navy">
        <Info className="mb-2 h-4 w-4 text-teal-dark" aria-hidden="true" />
        <p>
          <strong>Note:</strong> Time slots shown are based on the doctor's schedule. 
          Final availability will be confirmed by our reception desk when processing your booking.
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
          onClick={handleContinue}
          disabled={!appointmentTime}
          className={cn(
            'inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all sm:px-6',
            'disabled:cursor-not-allowed disabled:opacity-50',
            appointmentTime
              ? 'bg-navy text-white hover:bg-teal'
              : 'bg-soft-neutral text-muted'
          )}
        >
          <span>Continue to Your Details</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
