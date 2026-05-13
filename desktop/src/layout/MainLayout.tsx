import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TabManager } from './TabManager';
import './MainLayout.css';

interface MainLayoutProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export function MainLayout({ theme, toggleTheme }: MainLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeActions, setActiveActions] = useState<any[]>([]);

  // Function to dispatch an action to open an app (e.g. ChartGrid)
  const openApp = (appId: string) => {
    // We will pass this to TabManager
    setActiveActions([{ type: 'OPEN_APP', payload: { appId } }]);
    // Clear it immediately after to allow re-triggering
    setTimeout(() => setActiveActions([]), 50);
  };

  return (
    <div className="main-layout-wrapper">
      <div className="main-layout-content">
        <Sidebar 
          collapsed={collapsed} 
          onToggle={() => setCollapsed(!collapsed)}
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenApp={openApp}
        />
        <div className="content-area">
          <TabManager theme={theme} pendingActions={activeActions} />
        </div>
      </div>
      <div className="bottom-toolbar">
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <div>VolRV System Status: <span style={{ color: '#10b981' }}>Online</span></div>
          <div>Server Time: {new Date().toLocaleTimeString()}</div>
        </div>
      </div>
    </div>
  );
}
