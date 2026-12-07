import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { BrandSplash } from './components/common/BrandSplash';
import { preloadAllPages } from './routes/pageLoaders';

const SPLASH_SEEN_KEY = 'levosys-splash-seen';

function hasSeenSplashThisSession() {
  try {
    return window.sessionStorage.getItem(SPLASH_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function App() {
  const [showSplash, setShowSplash] = useState(() => !hasSeenSplashThisSession());

  const handleSplashComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setShowSplash(false);
  }, []);

  // Quietly warm up remaining lazy route chunks on refreshes where the splash is skipped.
  useEffect(() => {
    if (!showSplash) {
      preloadAllPages();
    }
  }, [showSplash]);

  return (
    <BrowserRouter>
      {showSplash ? <BrandSplash onComplete={handleSplashComplete} /> : null}
      <div inert={showSplash}>
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;
