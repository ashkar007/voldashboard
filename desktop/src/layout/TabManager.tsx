import { useEffect, useRef, useState } from 'react';
import { Layout, Model, TabNode, Actions } from 'flexlayout-react';
import type { IJsonModel } from 'flexlayout-react';
import 'flexlayout-react/style/dark.css'; // Using dark by default for now
import './TabManager.css';
import { ChartGridApp } from '../apps/ChartGrid/ChartGridApp';
import { AppTabContainer } from '../components/AppTabContainer';

interface TabManagerProps {
  theme: 'light' | 'dark';
  pendingActions: any[];
}

const initialModel: IJsonModel = {
  global: {
    tabEnablePopout: true,
    tabSetEnableMaximize: true,
  },
  borders: [],
  layout: {
    type: 'row',
    weight: 100,
    children: [
      {
        type: 'tabset',
        weight: 100,
        id: 'main_tabset',
        children: [
          {
            type: 'tab',
            name: 'Welcome',
            component: 'welcome',
            enableClose: false,
          }
        ]
      }
    ]
  }
};

export function TabManager({ theme, pendingActions }: TabManagerProps) {
  const layoutRef = useRef<any>(null);
  const [model] = useState<Model>(() => Model.fromJson(initialModel));

  useEffect(() => {
    // Override the flexlayout theme colors using our CSS variables if needed
    // This happens automatically since we inject CSS variables
  }, [theme]);

  useEffect(() => {
    if (pendingActions.length > 0) {
      pendingActions.forEach(action => {
        if (action.type === 'OPEN_APP') {
          const appId = action.payload.appId;
          
          let tabName = 'App';
          if (appId === 'chartgrid') tabName = 'Chart Grid';
          else if (appId === 'backtester') tabName = 'Backtester';
          else if (appId.startsWith('saved_chart')) tabName = 'Saved Chart';
          else if (appId.startsWith('saved_backtest')) tabName = 'Saved Backtest';
          else if (appId === 'settings') tabName = 'Settings';

          layoutRef.current?.addTabToActiveTabSet({
            type: 'tab',
            component: appId,
            name: tabName,
            id: `${appId}_${Date.now()}`
          });
        }
      });
    }
  }, [pendingActions]);

  const factory = (node: TabNode) => {
    const component = node.getComponent();
    
    if (component === 'welcome') {
      return (
        <div className="welcome-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '20px' }}>
          <h1>Welcome to VolRV</h1>
          <p>Select an app from the sidebar to begin.</p>
          
          <div className="backend-stats" style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
            <div className="stat-card" style={{ padding: '20px', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', minWidth: '150px', textAlign: 'center' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', color: 'var(--text-secondary)' }}>Active Engines</h3>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>4</div>
            </div>
            <div className="stat-card" style={{ padding: '20px', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', minWidth: '150px', textAlign: 'center' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', color: 'var(--text-secondary)' }}>CPU Utilization</h3>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>12%</div>
            </div>
            <div className="stat-card" style={{ padding: '20px', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', minWidth: '150px', textAlign: 'center' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', color: 'var(--text-secondary)' }}>Memory</h3>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>4.2 GB</div>
            </div>
          </div>
        </div>
      );
    }

    const handleClose = () => {
      model.doAction(Actions.deleteTab(node.getId()));
    };

    if (component === 'chartgrid') {
      return (
        <AppTabContainer tabId={node.getId()} tabName={node.getName()} onClose={handleClose}>
          <ChartGridApp tabId={node.getId()} />
        </AppTabContainer>
      );
    }

    // Default generic app component for others for now
    return (
      <AppTabContainer tabId={node.getId()} tabName={node.getName()} onClose={handleClose}>
        <div style={{ padding: 20 }}>
          <h2>{node.getName()} Placeholder</h2>
          <p>App ID: {component}</p>
        </div>
      </AppTabContainer>
    );
  };

  return (
    <div className={`tab-manager-container theme-${theme}`}>
      <Layout 
        ref={layoutRef}
        model={model} 
        factory={factory} 
      />
    </div>
  );
}
