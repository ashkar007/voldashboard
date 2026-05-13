interface ChartComponentProps {
  index: number;
}

export function ChartComponent({ index }: ChartComponentProps) {
  return (
    <div className="chart-component-wrapper">
      <div className="chart-header">
        Chart {index + 1}
      </div>
      <div className="chart-body">
        {/* Placeholder for EquiChart / klinecharts integration */}
        Chart View Area
      </div>
    </div>
  );
}
