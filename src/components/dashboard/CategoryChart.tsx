import React, { memo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { categoryData } from '../../data/mockData';

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { color: string } }>;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-3 py-2 shadow-lg">
        <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
          {payload[0].name}
        </p>
        <p className="text-sm font-bold" style={{ color: payload[0].payload.color }}>
          {payload[0].value}%
        </p>
      </div>
    );
  }
  return null;
};

export const CategoryChart: React.FC = memo(() => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-card">
      <h3 className="font-semibold text-slate-800 dark:text-white text-sm mb-5">
        Spending by Category
      </h3>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        
        <div className="relative w-48 h-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={88}
                paddingAngle={2}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {categoryData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-lg font-bold text-slate-900 dark:text-white">₹24,350</span>
            <span className="text-xs text-slate-400">Total</span>
          </div>
        </div>

        {/* Legend */}
        <ul className="flex-1 space-y-2.5 w-full" aria-label="Category breakdown">
          {categoryData.map((item) => (
            <li key={item.name} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="text-xs text-slate-600 dark:text-slate-400 truncate">
                  {item.name}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                {item.value}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});

CategoryChart.displayName = 'CategoryChart';
