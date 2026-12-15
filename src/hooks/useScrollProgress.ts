import { useEffect, useState } from 'react';

interface ScrollState {
  isScrolled: boolean;
  progressPercent: number;
  showBackToTop: boolean;
}

export function useScrollProgress(threshold = 36): ScrollState {
  const [state, setState] = useState<ScrollState>({
    isScrolled: false,
    progressPercent: 0,
    showBackToTop: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      setState({
        isScrolled: scrollY > threshold,
        progressPercent: progress,
        showBackToTop: scrollY > 460,
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return state;
}
