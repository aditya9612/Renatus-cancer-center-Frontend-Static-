import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { BookingStep, BookingFormData, BookingState } from '@/types/appointment';

interface BookingContextValue {
  state: BookingState;
  updateFormData: (data: Partial<BookingFormData>) => void;
  setCurrentStep: (step: BookingStep) => void;
  markStepComplete: (step: BookingStep) => void;
  canNavigateToStep: (step: BookingStep) => boolean;
  resetBooking: () => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

const STEP_ORDER: BookingStep[] = [
  'department',
  'doctor',
  'date',
  'time',
  'patient-info',
  'review',
];

const initialState: BookingState = {
  currentStep: 'department',
  formData: {
    consultationType: 'In-Person',
    appointmentType: 'Initial Consultation',
  },
  completedSteps: [],
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>(initialState);

  const updateFormData = useCallback((data: Partial<BookingFormData>) => {
    setState(prev => ({
      ...prev,
      formData: { ...prev.formData, ...data },
    }));
  }, []);

  const setCurrentStep = useCallback((step: BookingStep) => {
    setState(prev => ({ ...prev, currentStep: step }));
  }, []);

  const markStepComplete = useCallback((step: BookingStep) => {
    setState(prev => ({
      ...prev,
      completedSteps: prev.completedSteps.includes(step)
        ? prev.completedSteps
        : [...prev.completedSteps, step],
    }));
  }, []);

  const canNavigateToStep = useCallback((targetStep: BookingStep): boolean => {
    const targetIndex = STEP_ORDER.indexOf(targetStep);
    const currentIndex = STEP_ORDER.indexOf(state.currentStep);
    
    // Can always go back to a previous step
    if (targetIndex < currentIndex) {
      return true;
    }
    
    // Can only go forward if all previous steps are completed
    for (let i = 0; i < targetIndex; i++) {
      if (!state.completedSteps.includes(STEP_ORDER[i])) {
        return false;
      }
    }
    
    return true;
  }, [state.currentStep, state.completedSteps]);

  const goToNextStep = useCallback(() => {
    const currentIndex = STEP_ORDER.indexOf(state.currentStep);
    if (currentIndex < STEP_ORDER.length - 1) {
      setCurrentStep(STEP_ORDER[currentIndex + 1]);
    }
  }, [state.currentStep, setCurrentStep]);

  const goToPreviousStep = useCallback(() => {
    const currentIndex = STEP_ORDER.indexOf(state.currentStep);
    if (currentIndex > 0) {
      setCurrentStep(STEP_ORDER[currentIndex - 1]);
    }
  }, [state.currentStep, setCurrentStep]);

  const resetBooking = useCallback(() => {
    setState(initialState);
  }, []);

  const value: BookingContextValue = {
    state,
    updateFormData,
    setCurrentStep,
    markStepComplete,
    canNavigateToStep,
    resetBooking,
    goToNextStep,
    goToPreviousStep,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}

export { STEP_ORDER };
