import React, { useState, useRef, useMemo } from 'react';
import type { EconomicDataPoint } from '../types';

interface LineChartProps {
  data: EconomicDataPoint[];
  lineColor: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, lineColor }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: EconomicDataPoint } | null>(null);
  
  const { path, points, width, height, yMin, yMax, xLabels, yLabels } = useMemo(() => {
    const width = 500;
    const height = 300;
    const padding = { top: 20, right: 20, bottom: 40, left: 40 };

    if (!data || data.length === 0) return { path: '', points: [], width, height, yMin: 0, yMax: 0, xLabels: [], yLabels: [] };

    const values = data.map(d => d.value);
    const yMin = Math.min(...values) > 0 ? 0 : Math.min(...values) * 1.1;
    const yMax = Math.max(...values) * 1.1;

    const getX = (index: number) => padding.left + (index / (data.length - 1)) * (width - padding.left - padding.right);
    const getY = (value: number) => height - padding.bottom - ((value - yMin) / (yMax - yMin)) * (height - padding.top - padding.bottom);

    const path = data
      .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.value)}`)
      .join(' ');

    const points = data.map((d, i) => ({ x: getX(i), y: getY(d.value), data: d }));
    
    const xLabelCount = Math.min(data.length, 6);
    const xLabels = Array.from({ length: xLabelCount }, (_, i) => {
        const dataIndex = Math.floor(i * (data.length -1) / (xLabelCount-1));
        return { x: getX(dataIndex), label: data[dataIndex].date.substring(0,4) };
    });
    
    const yLabelCount = 5;
    const yLabels = Array.from({ length: yLabelCount }, (_, i) => {
        const value = yMin + (i / (yLabelCount - 1)) * (yMax - yMin);
        return { y: getY(value), label: value.toFixed(1) };
    });

    return { path, points, width, height, yMin, yMax, xLabels, yLabels };
  }, [data]);
  
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current || points.length === 0) return;
    const svgPoint = svgRef.current.createSVGPoint();
    svgPoint.x = e.clientX;
    svgPoint.y = e.clientY;
    
    const transformedPoint = svgPoint.matrixTransform(svgRef.current.getScreenCTM()?.inverse());
    
    const closestPoint = points.reduce((prev, curr) => 
        Math.abs(curr.x - transformedPoint.x) < Math.abs(prev.x - transformedPoint.x) ? curr : prev
    );

    setTooltip({ x: closestPoint.x, y: closestPoint.y, data: closestPoint.data });
  };
  
  const handleMouseLeave = () => setTooltip(null);

  return (
    <div className="w-full h-full relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Axes and Grid Lines */}
        <g className="text-xs text-gray-500">
          {yLabels.map(({ y, label }) => (
            <g key={y}>
                <line x1={40} x2={width - 20} y1={y} y2={y} stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,3" />
                <text x={35} y={y + 4} textAnchor="end">{label}%</text>
            </g>
          ))}
          {xLabels.map(({ x, label }) => (
            <text key={x} x={x} y={height - 15} textAnchor="middle">{label}</text>
          ))}
        </g>
        
        {/* Gradient */}
        <defs>
          <linearGradient id={`gradient-${lineColor}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity={0.4} />
            <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* Chart Path */}
        <path d={path} fill={`url(#gradient-${lineColor})`} stroke="none" />
        <path d={path} fill="none" stroke={lineColor} strokeWidth="2" />

        {/* Tooltip */}
        {tooltip && (
          <g transform={`translate(${tooltip.x}, ${tooltip.y})`}>
            <circle r="5" fill={lineColor} stroke="white" strokeWidth="2" />
            <line y1={height - 40 - tooltip.y} y2={0} stroke="rgba(107, 114, 128, 0.5)" strokeWidth="1" strokeDasharray="3,3" />
            <foreignObject x={-60} y={-60} width="120" height="50">
                <div xmlns="http://www.w3.org/1999/xhtml" className="bg-gray-900/80 text-white text-xs rounded-lg p-2 text-center shadow-lg border border-gray-600 backdrop-blur-sm">
                    <div className="font-bold">{tooltip.data.date}</div>
                    <div className="text-gray-300">{tooltip.data.value.toFixed(2)}%</div>
                </div>
            </foreignObject>
          </g>
        )}
      </svg>
    </div>
  );
};

export default LineChart;
