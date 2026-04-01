"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { StatCard } from '@/app/owner/dashboard/page';

export default function AdminDashboard() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // In a real app we'd fetch ALL applications
    const fetchApps = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await fetch('/api/applications', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success) {
          setApps(data.applications || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const filteredApps = apps.filter(a => a.applicationNumber.toLowerCase().includes(searchTerm.toLowerCase()));

  const getStatusColor = (s: string) => {
    switch(s) {
      case 'APPROVED': return 'text-green-700 bg-green-100';
      case 'REJECTED': return 'text-red-700 bg-red-100';
      case 'PENDING': return 'text-yellow-700 bg-yellow-100';
      default: return 'text-blue-700 bg-blue-100';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-[var(--text-secondary)]">Manage building approval applications</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Apps" value={apps.length} colorClass="text-blue-600" />
        <StatCard title="Pending" value={apps.filter(x => x.status === 'PENDING').length} colorClass="text-yellow-600" />
        <StatCard title="Approved" value={apps.filter(x => x.status === 'APPROVED').length} colorClass="text-green-600" />
        <StatCard title="Rejected" value={apps.filter(x => x.status === 'REJECTED').length} colorClass="text-red-600" />
      </div>

      <div className="bg-[var(--bg-primary)] p-4 rounded-lg border border-[var(--border-color)]">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0 text-sm">
          <div className="flex space-x-4">
            <select className="border rounded p-2 bg-transparent">
              <option className="text-black">Status: All</option>
              <option className="text-black">Pending</option>
              <option className="text-black">Approved</option>
            </select>
            <select className="border rounded p-2 bg-transparent">
              <option className="text-black">Type: All</option>
              <option className="text-black">Residential</option>
            </select>
          </div>
          <div>
            <input 
              type="text" 
              placeholder="Search by app #..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="px-4 py-2 border rounded-md min-w-[250px] bg-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
              <tr>
                <th className="px-4 py-3"><input type="checkbox" /></th>
                <th className="px-4 py-3 font-medium text-[var(--text-secondary)]">App #</th>
                <th className="px-4 py-3 font-medium text-[var(--text-secondary)]">Project</th>
                <th className="px-4 py-3 font-medium text-[var(--text-secondary)]">Status</th>
                <th className="px-4 py-3 font-medium text-[var(--text-secondary)]">Date Submitted</th>
                <th className="px-4 py-3 font-medium text-[var(--text-secondary)]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {filteredApps.map(app => (
                <tr key={app.id} className="hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="px-4 py-3"><input type="checkbox" /></td>
                  <td className="px-4 py-3 font-medium">{app.applicationNumber}</td>
                  <td className="px-4 py-3">{app.projectName}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    {new Date(app.createdDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/application/${app.id}`} className="text-blue-600 hover:text-blue-800 font-medium">
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-[var(--text-secondary)]">No applications found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
