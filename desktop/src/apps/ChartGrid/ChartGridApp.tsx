import { useState } from 'react';
import { ChartComponent } from './ChartComponent';
import './ChartGridApp.css';

interface ChartGridAppProps {
  tabId: string;
}

export function ChartGridApp({ tabId: _tabId }: ChartGridAppProps) {
  const [rows, setRows] = useState(1);
  const [cols, setCols] = useState(1);
  const [isGridActive, setIsGridActive] = useState(false);

  const handleStart = () => {
    setIsGridActive(true);
  };

  if (isGridActive) {
    const charts = [];
    for (let i = 0; i < rows * cols; i++) {
      charts.push(<ChartComponent key={i} index={i} />);
    }

    return (
      <div className="chart-grid-container">
        <div className="chart-grid-toolbar">
          <span>Grid: {rows}x{cols}</span>
          <button className="btn-secondary" onClick={() => setIsGridActive(false)}>Reconfigure</button>
        </div>
        <div 
          className="chart-grid-layout" 
          style={{ 
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            gridTemplateColumns: `repeat(${cols}, 1fr)`
          }}
        >
          {charts}
        </div>
      </div>
    );
  }

  return (
    <div className="grid-selector-container">
      <h2>Configure Chart Grid</h2>
      <div className="grid-selector-controls">
        <div className="control-group">
          <label>Rows (Max 5)</label>
          <input 
            type="number" 
            min="1" 
            max="5" 
            value={rows} 
            onChange={(e) => setRows(Math.min(5, Math.max(1, parseInt(e.target.value) || 1)))} 
          />
        </div>
        <div className="control-group">
          <label>Columns (Max 7)</label>
          <input 
            type="number" 
            min="1" 
            max="7" 
            value={cols} 
            onChange={(e) => setCols(Math.min(7, Math.max(1, parseInt(e.target.value) || 1)))} 
          />
        </div>
      </div>
      
      <div className="grid-preview">
        <div 
          className="grid-preview-inner"
          style={{ 
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            gridTemplateColumns: `repeat(${cols}, 1fr)`
          }}
        >
          {Array.from({ length: rows * cols }).map((_, i) => (
            <div key={i} className="grid-preview-cell" />
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={handleStart}>
        Create Grid
      </button>
    </div>
  );
}
