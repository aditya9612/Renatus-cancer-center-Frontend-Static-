import { Check } from 'lucide-react';
import { useBooking, STEP_ORDER } from '@/contexts/BookingContext';
import type { BookingStep } from '@/types/appointment';
import { cn } from '@/utils/cn';

const STEP_LABELS: Record<BookingStep, string> = {
  'department': 'Department',
  'doctor': 'Doctor',
  'date': 'Date',
  'time': 'Time',
  'patient-info': 'Your Details',
  'review': 'Review',
};

export function BookingProgress() {
  const { state, canNavigateToStep, setCurrentStep } = useBooking();
  const { currentStep, completedSteps } = state;

  const handleStepClick = (step: BookingStep) => {
    if (canNavigateToStep(step) && step !== currentStep) {
      setCurrentStep(step);
    }
  };

  return (
    <nav aria-label="Booking progress" className="mb-8">
      <ol className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
        {STEP_ORDER.map((step, index) => {
          const isCompleted = completedSteps.includes(step);
          const isCurrent = currentStep === step;
          const isClickable = canNavigateToStep(step) && !isCurrent;

          return (
            <li key={step} className="flex flex-1 items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => handleStepClick(step)}
                disabled={!isClickable}
                className={cn(
                  'group flex flex-1 items-center gap-2.5 transition-colors min-w-0',
                  isClickable && 'cursor-pointer hover:opacity-80'
                )}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all',
                    isCompleted && 'border-teal bg-teal text-white',
                    isCurrent && !isCompleted && 'border-teal bg-teal/10 text-teal-dark',
                    !isCurrent && !isCompleted && 'border-border-subtle bg-white text-muted'
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </span>
                <span
                  className={cn(
                    'hidden text-xs font-medium transition-colors sm:block truncate',
                    isCurrent && 'text-navy font-semibold',
                    !isCurrent && isCompleted && 'text-teal-dark',
                    !isCurrent && !isCompleted && 'text-muted'
                  )}
                >
                  {STEP_LABELS[step]}
                </span>
              </button>

              {index < STEP_ORDER.length - 1 && (
                <div
                  className={cn(
                    'hidden h-0.5 w-full max-w-[2rem] lg:max-w-[3rem] shrink transition-colors sm:block',
                    isCompleted ? 'bg-teal' : 'bg-border-subtle'
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
      
      {/* Mobile step label */}
      <div className="mt-3 text-center sm:hidden">
        <p className="text-xs text-muted">
          Step {STEP_ORDER.indexOf(currentStep) + 1} of {STEP_ORDER.length}:{' '}
          <span className="font-semibold text-navy">{STEP_LABELS[currentStep]}</span>
        </p>
      </div>
    </nav>
  );
}
