"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

export function StatCard({ title, value, colorClass }: { title: string, value: string | number, colorClass: string }) {
  return (
    <div className="bg-[var(--bg-primary)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm">
      <h3 className="text-[var(--text-secondary)] text-sm font-medium mb-2">{title}</h3>
      <div className={`text-3xl font-bold ${colorClass}`}>{value}</div>
    </div>
  );
}

export function ApplicationCard({ app }: { app: any }) {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'APPROVED': return 'bg-green-100 text-green-800 border-green-200';
      case 'REJECTED': return 'bg-red-100 text-red-800 border-red-200';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="bg-[var(--bg-primary)] p-5 rounded-xl border border-[var(--border-color)] hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-sm text-[var(--text-secondary)]">App #</span>
          <div className="font-bold text-lg">{app.applicationNumber}</div>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(app.status)} font-medium`}>
          {app.status}
        </span>
      </div>
      
      <div className="mb-4">
        <div className="text-sm text-[var(--text-secondary)] mb-1">Project</div>
        <div className="font-medium truncate">{app.projectName}</div>
      </div>

      <div className="flex justify-between text-sm text-[var(--text-secondary)] mb-6">
        <span>Days: 12</span>
        <span>Progress: {app.workflowStages?.length || 0}/9</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mt-auto">
        <Link 
          href={`/owner/application/${app.id}`} 
          className="flex-1 text-center py-2 px-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-md text-sm font-medium transition-colors"
        >
          View
        </Link>
        {app.status === 'APPROVED' && (
          <button className="flex-1 py-2 px-3 bg-green-50 hover:bg-green-100 text-green-700 dark:bg-green-900/30 dark:hover:bg-green-900/50 dark:text-green-400 rounded-md text-sm font-medium transition-colors">
            Download
          </button>
        )}
      </div>
    </div>
  );
}

export default function OwnerDashboard() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const res = await fetch('/api/applications', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success) {
          setApps(data.applications);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const total = apps.length;
  const approved = apps.filter(a => a.status === 'APPROVED').length;
  const pending = apps.filter(a => a.status === 'PENDING').length;
  const rejected = apps.filter(a => a.status === 'REJECTED').length;

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold mb-2">Welcome Back!</h1>
        <p className="text-[var(--text-secondary)]">Here is an overview of your building applications.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total" value={total} colorClass="text-blue-600 dark:text-blue-400" />
        <StatCard title="Approved" value={approved} colorClass="text-green-600 dark:text-green-400" />
        <StatCard title="Pending" value={pending} colorClass="text-yellow-600 dark:text-yellow-400" />
        <StatCard title="Rejected" value={rejected} colorClass="text-red-600 dark:text-red-400" />
      </div>

      <div className="flex justify-between items-center pb-4 border-b border-[var(--border-color)]">
        <h2 className="text-xl font-bold">My Applications</h2>
        <Link 
          href="/owner/application/new"
          className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-md font-medium transition-colors"
        >
          + New Application
        </Link>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {apps.length === 0 ? (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-[var(--border-color)] rounded-xl">
            <h3 className="text-lg font-medium mb-2">No applications yet</h3>
            <p className="text-[var(--text-secondary)] mb-4">You haven't submitted any building applications.</p>
            <Link 
              href="/owner/application/new"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Start your first application &rarr;
            </Link>
          </div>
        ) : (
          apps.map(app => (
            <ApplicationCard key={app.id} app={app} />
          ))
        )}
      </div>
    </div>
  );
}
