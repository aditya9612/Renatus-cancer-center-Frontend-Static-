import { 
  Activity, 
  Heart, 
  Stethoscope, 
  Apple, 
  Brain, 
  Dumbbell,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { useBooking } from '@/contexts/BookingContext';
import { DEPARTMENT_BOOKING_CONFIGS } from '@/data/specialties';
import { cn } from '@/utils/cn';
import type { LucideIcon } from 'lucide-react';

const DEPARTMENT_ICONS: Record<string, LucideIcon> = {
  'Medical Oncology': Stethoscope,
  'Breast Cancer Care': Heart,
  'Breast Surgery': Activity,
  'Cancer Prevention': Activity,
  'Nutrition': Apple,
  'Mental Health': Brain,
  'Physiotherapy': Dumbbell,
};

const DEPARTMENT_DESCRIPTIONS: Record<string, string> = {
  'Medical Oncology': 'Systemic cancer treatment, chemotherapy, targeted therapy, and immunotherapy',
  'Breast Cancer Care': 'Comprehensive breast cancer diagnosis, treatment, and surgical care',
  'Breast Surgery': 'Breast-conserving surgery and surgical oncology for breast conditions',
  'Cancer Prevention': 'Screening, early detection, and preventive oncology guidance',
  'Nutrition': 'Clinical oncology nutrition support and dietary management',
  'Mental Health': 'Psycho-oncology support for patients and caregivers',
  'Physiotherapy': 'Post-surgical rehabilitation and lymphoedema management',
};

export function DepartmentSelector() {
  const { state, updateFormData, markStepComplete, goToNextStep } = useBooking();
  const selectedDepartment = state.formData.department;

  const handleSelect = (department: string) => {
    updateFormData({ 
      department,
      // Reset doctor selection when department changes
      doctorId: undefined,
      doctorName: undefined,
    });
  };

  const handleContinue = () => {
    if (selectedDepartment) {
      markStepComplete('department');
      goToNextStep();
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-fluid-panel-h2 font-serif font-semibold leading-tight text-navy">
          Choose Department
        </h2>
        <p className="text-fluid-body text-muted">
          Select the department or specialty you would like to consult with
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {DEPARTMENT_BOOKING_CONFIGS.map((config) => {
          const Icon = DEPARTMENT_ICONS[config.department] || Stethoscope;
          const isSelected = selectedDepartment === config.department;
          const description = DEPARTMENT_DESCRIPTIONS[config.department] || '';

          return (
            <button
              key={config.department}
              type="button"
              onClick={() => handleSelect(config.department)}
              className={cn(
                'group relative flex flex-col items-start gap-3 rounded-xl border-2 p-4 text-left transition-all',
                'hover:border-teal/40 hover:bg-teal/5',
                isSelected
                  ? 'border-teal bg-teal/10'
                  : 'border-border-subtle bg-white'
              )}
            >
              {isSelected && (
                <CheckCircle2 
                  className="absolute right-3 top-3 h-5 w-5 text-teal" 
                  aria-hidden="true" 
                />
              )}
              
              <div
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-lg transition-colors',
                  isSelected
                    ? 'bg-teal text-white'
                    : 'bg-soft-neutral text-teal-dark group-hover:bg-teal/15'
                )}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <h3 className="text-[15.5px] font-semibold leading-snug text-navy">
                  {config.department}
                </h3>
                <p className="text-[13px] leading-relaxed text-muted">
                  {description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-end pt-4 border-t border-border-subtle">
        <button
          type="button"
          onClick={handleContinue}
          disabled={!selectedDepartment}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all',
            'disabled:cursor-not-allowed disabled:opacity-50',
            selectedDepartment
              ? 'bg-navy text-white hover:bg-teal hover:shadow-lg'
              : 'bg-soft-neutral text-muted'
          )}
        >
          <span>Continue to Doctor Selection</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
