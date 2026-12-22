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
    <nav aria-label="Booking progress" className="mb-7 sm:mb-8">
      <ol className="grid grid-cols-6 items-start gap-1.5 sm:gap-2">
        {STEP_ORDER.map((step, index) => {
          const isCompleted = completedSteps.includes(step);
          const isCurrent = currentStep === step;
          const isClickable = canNavigateToStep(step) && !isCurrent;

          return (
            <li key={step} className="relative flex flex-col items-center">
              {index < STEP_ORDER.length - 1 && (
                <div
                  className={cn(
                    'pointer-events-none absolute left-[calc(50%+1.15rem)] right-[calc(-50%+1.15rem)] top-3.5 hidden h-0.5 transition-colors sm:top-4 sm:block',
                    isCompleted ? 'bg-teal' : 'bg-border-subtle'
                  )}
                  aria-hidden="true"
                />
              )}

              <button
                type="button"
                onClick={() => handleStepClick(step)}
                disabled={!isClickable}
                className={cn(
                  'group relative z-10 flex flex-col items-center gap-1.5 text-center transition-colors',
                  isClickable && 'cursor-pointer hover:opacity-80'
                )}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all sm:h-8 sm:w-8',
                    isCompleted && 'border-teal bg-teal text-white',
                    isCurrent && !isCompleted && 'border-teal bg-teal/10 text-teal-dark',
                    !isCurrent && !isCompleted && 'border-border-subtle bg-white text-muted'
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </span>
                <span
                  className={cn(
                    'hidden text-[11px] font-medium leading-tight transition-colors sm:block lg:text-xs',
                    isCurrent && 'font-semibold text-navy',
                    !isCurrent && isCompleted && 'text-teal-dark',
                    !isCurrent && !isCompleted && 'text-muted'
                  )}
                >
                  {STEP_LABELS[step]}
                </span>
              </button>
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
