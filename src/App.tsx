import { LanguageProvider } from '@/hooks/LanguageProvider';
import { AppRouter } from '@/routes/AppRouter';

export function App() {
  return (
    <LanguageProvider>
      <AppRouter />
    </LanguageProvider>
  );
}

export default App;
