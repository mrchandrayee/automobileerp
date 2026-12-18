"use client";
import type { ReactNode } from "react";

export function TrendChart({ values = [28, 37, 32, 54, 46, 63, 52, 72, 61, 82, 70, 91] }: { values?: number[] }) {
  const width = 620;
  const height = 180;
  const left = 34;
  const right = 10;
  const top = 14;
  const bottom = 25;
  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;
  const points = values.map((value, index) => {
    const x = left + (index / Math.max(values.length - 1, 1)) * chartWidth;
    const y = top + chartHeight - (value / 100) * chartHeight;
    return [x, y] as const;
  });
  const line = points.map(([x, y], index) => `${index ? "L" : "M"}${x},${y}`).join(" ");
  const area = `${line} L${points.at(-1)?.[0] ?? 0},${height - bottom} L${left},${height - bottom} Z`;
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="chart-area">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Sample monthly sales trend">
        <defs>
          <linearGradient id="sales-area-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0b8177" stopOpacity=".17" />
            <stop offset="100%" stopColor="#0b8177" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((lineIndex) => {
          const y = top + (lineIndex / 3) * chartHeight;
          return (
            <g key={lineIndex}>
              <line x1={left} x2={width - right} y1={y} y2={y} stroke="#edf2f0" strokeDasharray="3 4" />
              <text x="0" y={y + 3} fill="#97a3a4" fontSize="9">
                {["$80k", "$60k", "$40k", "$20k"][lineIndex]}
              </text>
            </g>
          );
        })}
        <path d={area} fill="url(#sales-area-fill)" />
        <path d={line} fill="none" stroke="#0b8177" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
        {points.map(([x, y], index) =>
          index % 2 === 0 ? <circle key={index} cx={x} cy={y} r="3" fill="#fff" stroke="#0b8177" strokeWidth="2" /> : null,
        )}
        {labels.map((label, index) => (
          <text
            key={label}
            x={left + (index / (labels.length - 1)) * chartWidth}
            y={height - 5}
            fill="#97a3a4"
            fontSize="9"
            textAnchor="middle"
          >
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}

export function DashboardTrendChart() {
  const sales = [45, 52, 48, 62, 55, 68];
  const service = [28, 32, 35, 42, 38, 45];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const x = (index: number) => 38 + (index / (months.length - 1)) * 560;
  const y = (value: number) => 214 - (value / 80) * 195;
  const path = (values: number[]) =>
    values.map((value, index) => `${index ? "L" : "M"}${x(index)},${y(value)}`).join(" ");

  return (
    <div className="chart-area dashboard-chart-area">
      <svg viewBox="0 0 620 248" role="img" aria-label="Illustrative sales and service trend from January to June">
        {[0, 20, 40, 60, 80].map((value) => (
          <g key={value}>
            <line x1="38" x2="600" y1={y(value)} y2={y(value)} stroke="#dce6f4" strokeDasharray="3 4" />
            <text x="5" y={y(value) + 4} fill="#687c98" fontSize="12">{value}</text>
          </g>
        ))}
        <path d={path(sales)} fill="none" stroke="#246cf0" strokeWidth="2.5" />
        <path d={path(service)} fill="none" stroke="#20bf5b" strokeWidth="2.5" />
        {sales.map((value, index) => <circle key={`sales-${index}`} cx={x(index)} cy={y(value)} r="3" fill="white" stroke="#246cf0" strokeWidth="2" />)}
        {service.map((value, index) => <circle key={`service-${index}`} cx={x(index)} cy={y(value)} r="3" fill="white" stroke="#20bf5b" strokeWidth="2" />)}
        {months.map((month, index) => (
          <text key={month} x={x(index)} y="238" fill="#687c98" fontSize="12" textAnchor="middle">{month}</text>
        ))}
      </svg>
    </div>
  );
}

export function MonthlyPerformanceChart() {
  const sales = [45, 52, 48, 61, 54, 68];
  const service = [28, 32, 35, 42, 38, 45];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const y = (value: number) => 214 - (value / 80) * 195;

  return (
    <div className="chart-area dashboard-chart-area">
      <svg viewBox="0 0 620 248" role="img" aria-label="Illustrative monthly sales and service performance">
        {[0, 20, 40, 60, 80].map((value) => (
          <g key={value}>
            <line x1="38" x2="608" y1={y(value)} y2={y(value)} stroke="#dce6f4" strokeDasharray="3 4" />
            <text x="5" y={y(value) + 4} fill="#687c98" fontSize="12">{value}</text>
          </g>
        ))}
        {months.map((month, index) => {
          const center = 75 + index * 94;
          return (
            <g key={month}>
              <rect x={center - 24} y={y(sales[index])} width="27" height={214 - y(sales[index])} fill="#246cf0" />
              <rect x={center + 7} y={y(service[index])} width="27" height={214 - y(service[index])} fill="#20bf5b" />
              <text x={center + 3} y="238" fill="#687c98" fontSize="12" textAnchor="middle">{month}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
