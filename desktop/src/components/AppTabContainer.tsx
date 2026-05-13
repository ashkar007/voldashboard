import { ReactNode, useState } from 'react';
import { Settings, Save, X } from 'lucide-react';
import './AppTabContainer.css';

interface AppTabContainerProps {
  tabId: string;
  tabName: string;
  onClose: () => void;
  children: ReactNode;
}

export function AppTabContainer({ tabId, tabName, onClose, children }: AppTabContainerProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [localName, setLocalName] = useState(tabName);
  const [refreshInterval, setRefreshInterval] = useState(5);

  const handleSaveSettings = () => {
    // In a full implementation, this would dispatch an action to update the FlexLayout node name
    // and store the refresh interval.
    setShowSettings(false);
  };

  const handleSaveApp = () => {
    alert(`Saved ${localName} configuration.`);
  };

  return (
    <div className="app-tab-container">
      <div className="app-action-bar">
        <div className="app-title">{localName}</div>
        <div className="app-actions">
          <button className="action-btn" onClick={() => setShowSettings(!showSettings)} title="Settings">
            <Settings size={16} /> Settings
          </button>
          <button className="action-btn" onClick={handleSaveApp} title="Save">
            <Save size={16} /> Save
          </button>
          <button className="action-btn close-btn" onClick={onClose} title="Close">
            <X size={16} /> Close
          </button>
        </div>
      </div>

      {showSettings && (
        <div className="app-settings-popover">
          <div className="settings-header">
            <h3>Tab Settings</h3>
            <button onClick={() => setShowSettings(false)} className="close-icon"><X size={14}/></button>
          </div>
          <div className="settings-body">
            <div className="setting-row">
              <label>Tab Name</label>
              <input 
                type="text" 
                value={localName} 
                onChange={(e) => setLocalName(e.target.value)} 
              />
            </div>
            <div className="setting-row">
              <label>Refresh Every (minutes)</label>
              <input 
                type="number" 
                value={refreshInterval} 
                onChange={(e) => setRefreshInterval(Number(e.target.value))}
                min={1}
              />
            </div>
            <button className="save-settings-btn" onClick={handleSaveSettings}>Apply</button>
          </div>
        </div>
      )}

      <div className="app-content-area">
        {children}
      </div>
    </div>
  );
}
