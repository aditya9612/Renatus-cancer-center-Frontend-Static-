import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from '@/hooks/LanguageProvider';
import { AppRouter } from '@/routes/AppRouter';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppRouter />
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
