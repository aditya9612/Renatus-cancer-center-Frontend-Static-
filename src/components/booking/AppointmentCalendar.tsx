import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ArrowLeft, ArrowRight, Calendar, Info } from 'lucide-react';
import { useBooking } from '@/contexts/BookingContext';
import { 
  formatDateToISO, 
  isDateAvailable, 
  getDoctorSchedule,
  formatDisplayDate 
} from '@/utils/timeSlots';
import { cn } from '@/utils/cn';

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function AppointmentCalendar() {
  const { state, updateFormData, markStepComplete, goToNextStep, goToPreviousStep } = useBooking();
  const { doctorId, appointmentDate } = state.formData;

  const today = useMemo(() => new Date(), []);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const doctorSchedule = useMemo(() => {
    return doctorId ? getDoctorSchedule(doctorId) : null;
  }, [doctorId]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const totalDays = lastDay.getDate();

    const days: Array<{ date: Date; isCurrentMonth: boolean; isAvailable: boolean; isPast: boolean }> = [];

    // Previous month's days
    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(currentYear, currentMonth - 1, prevMonthLastDay - i);
      days.push({
        date,
        isCurrentMonth: false,
        isAvailable: false,
        isPast: true,
      });
    }

    // Current month's days
    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const isAvailable = doctorSchedule 
        ? isDateAvailable(date, doctorSchedule) 
        : !isPast;

      days.push({
        date,
        isCurrentMonth: true,
        isAvailable,
        isPast,
      });
    }

    // Next month's days to fill the grid
    const remainingDays = 42 - days.length; // 6 rows * 7 days
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(currentYear, currentMonth + 1, day);
      days.push({
        date,
        isCurrentMonth: false,
        isAvailable: false,
        isPast: false,
      });
    }

    return days;
  }, [currentMonth, currentYear, doctorSchedule, today]);

  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDateSelect = (date: Date) => {
    const dateStr = formatDateToISO(date);
    updateFormData({ 
      appointmentDate: dateStr,
      // Reset time when date changes
      appointmentTime: undefined,
      appointmentTime24: undefined,
    });
  };

  const handleContinue = () => {
    if (appointmentDate) {
      markStepComplete('date');
      goToNextStep();
    }
  };

  const isPreviousMonthDisabled = 
    currentYear === today.getFullYear() && currentMonth <= today.getMonth();

  const isNextMonthDisabled = 
    currentYear === today.getFullYear() + 1 && currentMonth >= today.getMonth() + 2;

  if (!doctorId) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-center">
        <Info className="mx-auto h-8 w-8 text-amber-600" aria-hidden="true" />
        <p className="mt-3 text-sm text-amber-900">
          Please select a department and doctor first
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-fluid-panel-h2 font-serif font-semibold leading-tight text-navy">
          Select Appointment Date
        </h2>
        <p className="text-fluid-body text-muted">
          Choose a date for your consultation
        </p>
        {appointmentDate && (
          <p className="text-sm font-medium text-teal-dark">
            Selected: {formatDisplayDate(appointmentDate)}
          </p>
        )}
      </div>

      <div className="rounded-xl border border-border-subtle bg-white p-4 sm:p-6">
        {/* Calendar Header */}
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePreviousMonth}
            disabled={isPreviousMonthDisabled}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-navy transition-colors hover:bg-soft-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <h3 className="font-serif text-lg font-semibold text-navy">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h3>

          <button
            type="button"
            onClick={handleNextMonth}
            disabled={isNextMonthDisabled}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-navy transition-colors hover:bg-soft-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="mb-2 grid grid-cols-7 gap-1">
          {WEEKDAY_LABELS.map((day) => (
            <div
              key={day}
              className="flex h-10 items-center justify-center text-xs font-semibold uppercase tracking-wider text-muted"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => {
            const dateStr = formatDateToISO(day.date);
            const isSelected = appointmentDate === dateStr;
            const isToday = dateStr === formatDateToISO(today);

            return (
              <button
                key={index}
                type="button"
                onClick={() => day.isAvailable && day.isCurrentMonth && handleDateSelect(day.date)}
                disabled={!day.isAvailable || !day.isCurrentMonth}
                className={cn(
                  'relative flex h-11 items-center justify-center rounded-lg text-sm font-medium transition-all',
                  'disabled:cursor-not-allowed',
                  !day.isCurrentMonth && 'text-muted/30',
                  day.isCurrentMonth && day.isPast && 'text-muted/50',
                  day.isCurrentMonth && day.isAvailable && !isSelected && 'text-navy hover:bg-teal/10 hover:text-teal-dark',
                  day.isCurrentMonth && !day.isAvailable && 'text-muted/40 line-through',
                  isSelected && 'bg-teal text-white shadow-md',
                  isToday && !isSelected && 'ring-2 ring-teal/40'
                )}
                aria-label={day.isCurrentMonth ? formatDisplayDate(dateStr) : undefined}
                aria-pressed={isSelected}
              >
                {day.date.getDate()}
                {isToday && !isSelected && (
                  <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-teal" />
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border-subtle pt-4 text-xs text-muted">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded bg-teal" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded ring-2 ring-teal/40" />
            <span>Today</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded bg-soft-neutral" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded bg-muted/20 line-through" />
            <span>Unavailable</span>
          </div>
        </div>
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
          disabled={!appointmentDate}
          className={cn(
            'inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all sm:px-6',
            'disabled:cursor-not-allowed disabled:opacity-50',
            appointmentDate
              ? 'bg-navy text-white hover:bg-teal'
              : 'bg-soft-neutral text-muted'
          )}
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Continue to Time Selection</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
