import { AlertTriangle, Phone } from 'lucide-react';
import { EMERGENCY_GUIDANCE, HOSPITAL_INFO } from '@/data/hospital';
import { cn } from '@/utils/cn';

interface EmergencyNoticeProps {
  compact?: boolean;
  className?: string;
}

export function EmergencyNotice({ compact = false, className }: EmergencyNoticeProps) {
  return (
    <aside
      aria-label="Urgent and emergency medical care guidance"
      className={cn(
        'rounded-2xl border border-amber-300/85 border-l-4 border-l-amber-600 bg-amber-50/90 text-navy',
        compact ? 'p-4 text-xs' : 'p-5 text-xs sm:p-6 sm:text-sm',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-800">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-900">
            {EMERGENCY_GUIDANCE.eyebrow}
          </p>
          <h3 className="mt-1 font-serif text-[clamp(1.02rem,0.96rem+0.25vw,1.15rem)] font-semibold text-navy">
            {EMERGENCY_GUIDANCE.title}
          </h3>
          <p className="mt-1.5 max-w-[66ch] leading-relaxed text-ink/90">{EMERGENCY_GUIDANCE.summary}</p>
          {!compact && (
            <ul className="mt-2.5 space-y-1.5 leading-relaxed text-ink/90">
              {EMERGENCY_GUIDANCE.actionPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3.5 flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="btn-press inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white hover:bg-teal sm:px-3.5"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>Call Reception: {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <span className="text-xs font-medium text-amber-950">
              Emergency Helpline (India): <strong className="whitespace-nowrap">108 / 112</strong>
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
