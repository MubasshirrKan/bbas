"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function ApplicationDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [app, setApp] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Timeline');

  useEffect(() => {
    // In a real app we'd fetch the specific ID
    const fetchApp = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await fetch('/api/applications', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        const found = data.applications?.find((a: any) => a.id === id);
        if (found) setApp(found);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchApp();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!app) return <div>Application not found</div>;

  const tabs = ['Details', 'Documents', 'Issues', 'Messages', 'Timeline'];

  return (
    <div className="space-y-6">
      <button onClick={() => router.back()} className="text-[var(--text-secondary)] hover:text-green-600">
        &larr; Back to Dashboard
      </button>

      <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] p-6 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">App #{app.applicationNumber}</h1>
            <div className="text-[var(--text-secondary)]">Project: {app.projectName}</div>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col items-end">
            <span className={`px-3 py-1 rounded-full border text-sm font-medium
              ${app.status === 'APPROVED' ? 'bg-green-100 text-green-800' : 
                app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}
            >
              Status: {app.status}
            </span>
            <div className="mt-2 text-sm">⭐ 75/100 AI Score</div>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="w-full hide-scrollbar overflow-x-auto mb-8 border-t border-b border-[var(--border-color)] py-6">
          <div className="flex items-center min-w-max px-4">
            {[1,2,3,4,5,6,7,8,9].map((stage, i) => (
              <div key={stage} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                    ${i === 0 ? 'bg-green-600 text-white shadow-md' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}
                  >
                    {i === 0 ? '✓' : stage}
                  </div>
                  <span className="text-xs mt-2 w-20 text-center text-[var(--text-secondary)]">Stage {stage}</span>
                </div>
                {i < 8 && <div className={`w-16 h-1 mx-2 ${i === 0 ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'}`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex space-x-1 border-b border-[var(--border-color)] mb-6 overflow-x-auto hide-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors
                ${activeTab === tab 
                  ? 'border-green-600 text-green-700 dark:text-green-500' 
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-gray-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[200px]">
          {activeTab === 'Timeline' && (
            <div className="space-y-4">
              <h3 className="font-bold text-lg mb-4">Application History</h3>
              <div className="flex">
                <div className="flex flex-col items-center mr-4">
                  <div className="w-3 h-3 bg-green-600 rounded-full" />
                  <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700" />
                </div>
                <div className="pb-8">
                  <div className="font-medium">Application Submitted</div>
                  <div className="text-sm text-[var(--text-secondary)]">{new Date(app.createdDate).toLocaleString()}</div>
                </div>
              </div>
              <div className="flex">
                <div className="flex flex-col items-center mr-4">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700" />
                </div>
                <div className="pb-8">
                  <div className="font-medium">Document Verification Started</div>
                  <div className="text-sm text-[var(--text-secondary)]">Pending API check...</div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'Details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="font-bold text-gray-500 mb-2 uppercase text-xs">Project Info</h4>
                <div className="space-y-2">
                  <div className="flex justify-between border-b pb-1"><span className="text-[var(--text-secondary)]">Name</span> <span className="font-medium">{app.projectName}</span></div>
                  <div className="flex justify-between border-b pb-1"><span className="text-[var(--text-secondary)]">Type</span> <span className="font-medium">Residential</span></div>
                  <div className="flex justify-between border-b pb-1"><span className="text-[var(--text-secondary)]">Authority</span> <span className="font-medium">RAJUK</span></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Documents' && (
            <div>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="pb-2">Document</th>
                    <th className="pb-2">AI Score</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3">Land_Deed.pdf</td>
                    <td>95/100</td>
                    <td><span className="px-2 py-1 bg-green-100 text-green-800 rounded">Verified</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'Issues' && (
            <div className="text-center py-8 text-[var(--text-secondary)]">
              No issues recorded yet.
            </div>
          )}

          {activeTab === 'Messages' && (
            <div className="text-center py-8 text-[var(--text-secondary)]">
              No messages found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
