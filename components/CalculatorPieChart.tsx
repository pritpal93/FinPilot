import React from 'react';

interface PieChartProps {
  data: { label: string; value: number; color: string }[];
}

const CalculatorPieChart: React.FC<PieChartProps> = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  if (total === 0) {
    return (
        <div className="flex items-center justify-center w-full h-full">
            <p className="text-gray-500">Enter data to see the chart</p>
        </div>
    );
  }

  let accumulatedPercentage = 0;
  const viewBox = 100;
  const radius = 40;

  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent) * radius;
    const y = Math.sin(2 * Math.PI * percent) * radius;
    return [x, y];
  };

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <svg width="100%" height="100%" viewBox={`-${viewBox / 2} -${viewBox / 2} ${viewBox} ${viewBox}`} className="transform -rotate-90">
        {data.map((item) => {
          const percentage = item.value / total;
          const [startX, startY] = getCoordinatesForPercent(accumulatedPercentage);
          
          accumulatedPercentage += percentage;
          
          const [endX, endY] = getCoordinatesForPercent(accumulatedPercentage);
          const largeArcFlag = percentage > 0.5 ? 1 : 0;

          const pathData = [
            `M ${startX} ${startY}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
            `L 0 0`,
          ].join(' ');

          return (
            <path
              key={item.label}
              d={pathData}
              fill={item.color}
              stroke="#1f2937"
              strokeWidth={1}
            />
          );
        })}
      </svg>
    </div>
  );
};

export default CalculatorPieChart;