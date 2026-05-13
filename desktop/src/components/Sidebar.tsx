import { Grid, ChevronLeft, ChevronRight, Moon, Sun, LayoutDashboard } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onOpenApp: (appId: string) => void;
}

export function Sidebar({ collapsed, onToggle, theme, toggleTheme, onOpenApp }: SidebarProps) {
  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-title">VolRV</div>
        <button className="toggle-btn" onClick={onToggle} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="sidebar-menu">
        {/* Apps Section */}
        <div className="menu-section">
          <div className="menu-section-title">
            {collapsed ? '...' : 'Apps'}
          </div>
          
          <div className="menu-item" onClick={() => onOpenApp('chartgrid')}>
            <div className="menu-icon"><Grid size={20} /></div>
            <div className="menu-text">Chart Grid</div>
          </div>

          <div className="menu-item" onClick={() => onOpenApp('backtester')}>
            <div className="menu-icon"><LayoutDashboard size={20} /></div>
            <div className="menu-text">Backtester</div>
          </div>
        </div>

        {/* My Charts Section */}
        <div className="menu-section">
          <div className="menu-section-title">
            {collapsed ? '...' : 'My Charts'}
          </div>
          
          <div className="menu-item" onClick={() => onOpenApp('saved_chart_1')}>
            <div className="menu-icon"><Grid size={20} /></div>
            <div className="menu-text">My saved chart 1</div>
          </div>

          <div className="menu-item" onClick={() => onOpenApp('saved_chart_2')}>
            <div className="menu-icon"><Grid size={20} /></div>
            <div className="menu-text">My saved chart 2</div>
          </div>
        </div>

        {/* My Backtests Section */}
        <div className="menu-section">
          <div className="menu-section-title">
            {collapsed ? '...' : 'My Backtests'}
          </div>
          
          <div className="menu-item" onClick={() => onOpenApp('saved_backtest_1')}>
            <div className="menu-icon"><LayoutDashboard size={20} /></div>
            <div className="menu-text">My backtest 1</div>
          </div>

          <div className="menu-item" onClick={() => onOpenApp('saved_backtest_2')}>
            <div className="menu-icon"><LayoutDashboard size={20} /></div>
            <div className="menu-text">My backtest 2</div>
          </div>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="menu-item" onClick={() => onOpenApp('settings')} title="Settings">
          <div className="menu-icon">
            <LayoutDashboard size={20} /> {/* Can use a settings icon later if imported */}
          </div>
          <div className="menu-text">
            Settings
          </div>
        </div>
        <div className="menu-item" onClick={toggleTheme} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
          <div className="menu-icon">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </div>
          <div className="menu-text">
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </div>
        </div>
      </div>
    </div>
  );
}
