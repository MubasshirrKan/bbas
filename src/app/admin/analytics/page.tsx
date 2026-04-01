"use client";

import { StatCard } from '@/app/owner/dashboard/page';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const submissionsData = [
  { name: '1 Mar', count: 12 }, { name: '5 Mar', count: 19 },
  { name: '10 Mar', count: 15 }, { name: '15 Mar', count: 22 },
  { name: '20 Mar', count: 18 }, { name: '25 Mar', count: 30 },
  { name: '30 Mar', count: 25 },
];

const statusData = [
  { name: 'Approved', value: 28 },
  { name: 'Pending', value: 45 },
  { name: 'Rejected', value: 4 },
  { name: 'Review', value: 10 },
];

const stageData = [
  { name: 'Stage 1', days: 1 }, { name: 'Stage 2', days: 8 },
  { name: 'Stage 3', days: 12 }, { name: 'Stage 4', days: 10 },
  { name: 'Stage 5', days: 5 }, { name: 'Stage 6', days: 3 },
];

const COLORS = ['#22c55e', '#eab308', '#ef4444', '#3b82f6'];

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
          <p className="text-[var(--text-secondary)]">Insights into building approvals</p>
        </div>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-white border border-gray-300 dark:bg-gray-800 dark:border-gray-600 rounded text-sm font-medium">Export PDF</button>
          <button className="px-4 py-2 bg-green-600 text-white rounded text-sm font-medium">Export Excel</button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Apps" value="87" colorClass="text-blue-600" />
        <StatCard title="This Month" value="12" colorClass="text-purple-600" />
        <StatCard title="Approval Rate" value="64%" colorClass="text-green-600" />
        <StatCard title="Avg Processing" value="28 days" colorClass="text-yellow-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[var(--bg-primary)] p-6 rounded-xl border border-[var(--border-color)]">
          <h3 className="font-bold mb-4">Submissions (30 Days)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={submissionsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[var(--bg-primary)] p-6 rounded-xl border border-[var(--border-color)]">
          <h3 className="font-bold mb-4">Applications by Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[var(--bg-primary)] p-6 rounded-xl border border-[var(--border-color)] col-span-1 lg:col-span-2">
          <h3 className="font-bold mb-4">Average Processing Time by Stage (Days)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="days" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
