"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function AdminApplicationDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [app, setApp] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={() => router.back()} className="text-[var(--text-secondary)] hover:text-blue-600">
          &larr; Back
        </button>
        <h1 className="text-2xl font-bold">Review: {app.applicationNumber}</h1>
      </div>

      <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] p-4 rounded-xl flex justify-between items-center flex-wrap gap-4 shadow-sm">
        <div>
          <span className="text-[var(--text-secondary)]">Project:</span> <span className="font-semibold">{app.projectName}</span>
        </div>
        <div>
          <span className="text-[var(--text-secondary)]">Status:</span> 
          <span className={`ml-2 px-3 py-1 rounded-full text-xs font-bold border
            ${app.status === 'APPROVED' ? 'bg-green-100 text-green-800' : 
              app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
            {app.status}
          </span>
        </div>
        <div className="text-red-600 font-medium">
          ⚠️ 12 days remaining of 15
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Side 60% */}
        <div className="w-full lg:w-3/5 space-y-6">
          <div className="bg-[var(--bg-primary)] p-6 rounded-xl border border-[var(--border-color)]">
            <h2 className="text-lg font-bold mb-4 border-b pb-2">Documents</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 border rounded bg-green-50 dark:bg-green-900/10">
                <div>
                  <div className="font-medium">Land_Deed.pdf</div>
                  <div className="text-xs text-green-700 font-medium">✓ Verified | 95/100</div>
                </div>
                <div className="space-x-2">
                  <button className="text-sm text-blue-600 hover:underline">View</button>
                  <button className="text-sm text-blue-600 hover:underline">Download</button>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 border rounded bg-red-50 dark:bg-red-900/10 border-red-200">
                <div>
                  <div className="font-medium">Arch_Plan.pdf</div>
                  <div className="text-xs text-red-700 font-medium">✗ Rejected | 68/100</div>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">Feedback: FAR exceeds limit</div>
                </div>
                <div className="space-x-2">
                  <button className="text-sm text-blue-600 hover:underline">View</button>
                  <button className="text-sm text-blue-600 hover:underline">Re-analyze</button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[var(--bg-primary)] p-6 rounded-xl border border-[var(--border-color)]">
            <h2 className="text-lg font-bold mb-4 border-b pb-2">Issues</h2>
            <div className="space-y-3">
              <div className="p-4 border-l-4 border-red-500 bg-[var(--bg-secondary)] rounded-r">
                <div className="flex justify-between">
                  <span className="font-bold">FAR EXCEEDS (Critical)</span>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">Deadline: 7 April</span>
                </div>
                <div className="text-sm mt-2 text-[var(--text-secondary)]">Desc: 4.2 vs 4.0 max</div>
                <div className="text-sm">Action: Reduce area</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side 40% */}
        <div className="w-full lg:w-2/5 space-y-6">
          <div className="bg-[var(--bg-primary)] p-6 rounded-xl border border-[var(--border-color)]">
            <h2 className="text-lg font-bold mb-4 border-b pb-2">Officer Controls</h2>
            
            <div className="space-y-3 mb-6">
              <button className="w-full py-2 bg-green-700 hover:bg-green-800 text-white rounded font-medium shadow-sm transition-colors">
                Move to Next Stage
              </button>
              <button className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded font-medium shadow-sm transition-colors">
                Raise Objection
              </button>
              <button className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded font-medium transition-colors">
                Send SMS
              </button>
              <button className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded font-medium transition-colors">
                View AI Analysis
              </button>
            </div>

            <div className="bg-[var(--bg-secondary)] p-4 rounded-lg mb-6 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Current Stage:</span> <span className="font-medium">Technical Review</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Assigned:</span> <span className="font-medium">Hassan</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Started:</span> <span className="font-medium">22 Mar 2025</span></div>
            </div>

            <div>
              <label className="block font-medium mb-2 text-sm">Officer Notes</label>
              <textarea 
                className="w-full h-32 p-3 border border-[var(--border-color)] rounded bg-transparent focus:ring-2 focus:ring-green-500 text-sm"
                placeholder="Type your review notes here..."
              />
              <div className="flex justify-end mt-2">
                <span className="text-xs text-green-600">✓ Auto-saved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
