import { useScrollProgress } from '@/hooks/useScrollProgress';

export function ScrollProgressBar() {
  const { progressPercent } = useScrollProgress(10);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div
        className="renatus-scroll-progress h-full bg-gradient-to-r from-navy via-teal to-gold transition-[width] duration-150 ease-out"
        style={{ width: `${progressPercent}%` }}
      />
    </div>
  );
}
