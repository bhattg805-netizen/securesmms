import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#6366f1'];

interface AdminAnalyticsChartsProps {
  totalRevenue: number;
  totalDeposited: number;
  todayRevenue: number;
  todayDeposited: number;
  statusChart: { status: string; count: number }[];
}

export const AdminAnalyticsCharts: React.FC<AdminAnalyticsChartsProps> = ({
  totalRevenue,
  totalDeposited,
  todayRevenue,
  todayDeposited,
  statusChart,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
      <div className="lg:col-span-2 min-w-0 glass-card p-4 sm:p-6 rounded-2xl border border-white/5 h-[260px] sm:h-[350px] flex flex-col">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4 sm:mb-6">
          <h3 className="text-sm font-bold text-white">Financial Velocity</h3>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-gray-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-[#7c3aed]"></span> Lifetime
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Today
            </span>
          </div>
        </div>
        <div className="flex-1 w-full min-w-0 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={[
                { name: 'Revenue', amount: totalRevenue, fill: '#7c3aed' },
                { name: 'Deposits', amount: totalDeposited, fill: '#6366f1' },
                { name: 'Today Rev', amount: todayRevenue || 0, fill: '#10b981' },
                { name: 'Today Fund', amount: todayDeposited || 0, fill: '#06b6d4' },
              ]}
            >
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} />
              <YAxis stroke="#9ca3af" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2937' }} />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]} barSize={36}>
                {[
                  { fill: '#7c3aed' },
                  { fill: '#6366f1' },
                  { fill: '#10b981' },
                  { fill: '#06b6d4' },
                ].map((entry, index) => (
                  <Cell key={`bar-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="min-w-0 glass-card p-4 sm:p-6 rounded-2xl border border-white/5 h-[260px] sm:h-[350px] flex flex-col">
        <h3 className="text-sm font-bold text-white mb-4 sm:mb-6">Order Status Breakdown</h3>
        <div className="flex-1 w-full min-w-0 min-h-0">
          {statusChart.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChart}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={5}
                >
                  {statusChart.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2937' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-xs">No active orders.</div>
          )}
        </div>
      </div>
    </div>
  );
};
