import { useState, useEffect } from 'react';
import { MainLayout } from './layout/MainLayout';
import './index.css';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="h-full w-full flex">
      <MainLayout theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}

export default App;
