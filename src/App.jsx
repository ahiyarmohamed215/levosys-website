import { useCallback, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { BrandSplash } from './components/common/BrandSplash';

export function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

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
