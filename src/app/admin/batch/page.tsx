"use client";

import { useState } from 'react';

export default function BatchAnalysisPage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<any>(null);

  const startAnalysis = () => {
    setAnalyzing(true);
    setProgress(0);
    setResults(null);
    
    // Simulate real-time progress
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setAnalyzing(false);
          setResults({
            total_issues: 12,
            critical_issues: 3,
            major_issues: 5,
            minor_issues: 4,
            average_score: 72.4,
            apps: [
              { id: 'RAJ-001', owner: 'John Doe', score: 65, issues: 3 },
              { id: 'RAJ-002', owner: 'Jane Smith', score: 82, issues: 1 },
              { id: 'RAJ-003', owner: 'Ahmed Khan', score: 70, issues: 4 }
            ]
          });
          return 100;
        }
        return p + 5;
      });
    }, 200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Batch Analysis</h1>
        <p className="text-[var(--text-secondary)]">Analyze multiple applications simultaneously</p>
      </div>

      {!analyzing && !results && (
        <div className="bg-[var(--bg-primary)] p-12 border border-[var(--border-color)] rounded-xl text-center shadow-sm">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-xl font-bold mb-2">Ready to analyze 3 applications</h2>
          <p className="text-[var(--text-secondary)] mb-6">This process evaluates documents using AI for fast compliance screening.</p>
          <button 
            onClick={startAnalysis}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-transform active:scale-95"
          >
            Start Analyzing Selected (3 rows)
          </button>
        </div>
      )}

      {analyzing && (
        <div className="bg-[var(--bg-primary)] p-12 border border-[var(--border-color)] rounded-xl text-center shadow-sm">
          <h2 className="text-xl font-bold mb-4">Analyzing 3 applications...</h2>
          <div className="w-full bg-gray-200 dark:bg-gray-700 h-4 rounded-full overflow-hidden mb-2">
            <div className="bg-purple-600 h-full transition-all duration-200" style={{width: `${progress}%`}} />
          </div>
          <p className="text-[var(--text-secondary)] text-sm">{progress}% complete</p>
        </div>
      )}

      {results && (
        <div className="space-y-6 fade-in">
          <div className="bg-white dark:bg-gray-800 p-6 border-t-4 border-t-purple-500 rounded-b-xl shadow-lg border-x border-b border-[var(--border-color)]">
            <h2 className="text-xl font-bold mb-6">Analysis Results Summary</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center">
                <div className="text-sm text-[var(--text-secondary)]">Avg Score</div>
                <div className="text-2xl font-bold text-purple-600">{results.average_score}/100</div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center">
                <div className="text-sm text-[var(--text-secondary)]">Critical Issues</div>
                <div className="text-2xl font-bold text-red-600">{results.critical_issues}</div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center">
                <div className="text-sm text-[var(--text-secondary)]">Major Issues</div>
                <div className="text-2xl font-bold text-yellow-600">{results.major_issues}</div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center">
                <div className="text-sm text-[var(--text-secondary)]">Est. Resolution</div>
                <div className="text-2xl font-bold text-blue-600">12 days</div>
              </div>
            </div>

            <h3 className="font-bold mb-4">Per Application Breakdown</h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="pb-2">App #</th>
                  <th className="pb-2">Owner</th>
                  <th className="pb-2">Score</th>
                  <th className="pb-2">Issues</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {results.apps.map((app: any) => (
                  <tr key={app.id}>
                    <td className="py-3 font-medium">{app.id}</td>
                    <td>{app.owner}</td>
                    <td>
                      <span className={`px-2 py-1 rounded text-xs font-bold
                        ${app.score >= 80 ? 'bg-green-100 text-green-800' : 
                          app.score >= 70 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                        {app.score}/100
                      </span>
                    </td>
                    <td><span className="text-red-600 font-medium">{app.issues} issues</span></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-8 pt-6 border-t flex space-x-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded">Send SMS to All</button>
              <button className="px-6 py-2 bg-purple-600 text-white rounded">Download Batch Report</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
