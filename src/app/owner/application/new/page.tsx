"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DocumentUpload } from '@/components/DocumentUpload';

export default function ApplicationWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    projectName: '',
    buildingType: '',
    height: '',
    area: '',
    description: '',
    
    landAddress: '',
    landArea: '',
    roadFrontage: '',
    ownershipType: '',
    
    solar: false,
    rainwater: false,
    greenRoof: false,
    evCharge: false,
    
    files: [] as File[]
  });

  const updateData = (fields: Partial<typeof data>) => setData(p => ({ ...p, ...fields }));

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const isValidStep1 = data.projectName && data.buildingType;
  const isValidStep2 = data.landAddress && data.landArea;

  const submit = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if (result.success) {
        alert("Application submitted! Your number is: " + result.application.applicationNumber);
        router.push('/owner/dashboard');
      } else {
        alert("Failed to create application.");
      }
    } catch (err) {
      alert("Error submitting.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Progress */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">New Building Application</h2>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Step {step} of 5</span>
          <span className="text-sm text-[var(--text-secondary)]">
            {step === 1 && "Project Info"}
            {step === 2 && "Land Info"}
            {step === 3 && "Green Initiatives"}
            {step === 4 && "Documents"}
            {step === 5 && "Review & Submit"}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-green-600 h-full transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-8 mb-6 shadow-sm min-h-[400px]">
        {step === 1 && (
          <div className="space-y-6 fade-in">
            <h3 className="text-xl font-bold border-b pb-4">Project Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">Project Name *</label>
                <input type="text" value={data.projectName} onChange={e => updateData({projectName: e.target.value})} className="w-full px-4 py-2 border rounded bg-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Building Type *</label>
                <select value={data.buildingType} onChange={e => updateData({buildingType: e.target.value})} className="w-full px-4 py-2 border rounded bg-transparent [&>option]:text-black">
                  <option value="">Select type...</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Mixed">Mixed-use</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Building Height (ft)</label>
                <input type="number" value={data.height} onChange={e => updateData({height: e.target.value})} className="w-full px-4 py-2 border rounded bg-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Total Floor Area (sqft)</label>
                <input type="number" value={data.area} onChange={e => updateData({area: e.target.value})} className="w-full px-4 py-2 border rounded bg-transparent" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 fade-in">
            <h3 className="text-xl font-bold border-b pb-4">Land Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-full">
                <label className="block text-sm font-medium mb-1">Land Address *</label>
                <input type="text" value={data.landAddress} onChange={e => updateData({landAddress: e.target.value})} className="w-full px-4 py-2 border rounded bg-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Land Area (sqft) *</label>
                <input type="number" value={data.landArea} onChange={e => updateData({landArea: e.target.value})} className="w-full px-4 py-2 border rounded bg-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Road Frontage (ft)</label>
                <input type="number" value={data.roadFrontage} onChange={e => updateData({roadFrontage: e.target.value})} className="w-full px-4 py-2 border rounded bg-transparent" />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 fade-in">
            <h3 className="text-xl font-bold border-b pb-4">Green Initiatives (Optional)</h3>
            <div className="space-y-4">
              <label className="flex items-center space-x-3 p-4 border rounded hover:bg-[var(--bg-secondary)] cursor-pointer">
                <input type="checkbox" checked={data.solar} onChange={e => updateData({solar: e.target.checked})} className="w-5 h-5" />
                <div>
                  <div className="font-medium">Solar Panels</div>
                  <div className="text-sm text-[var(--text-secondary)]">Eligible for 5% tax reduction</div>
                </div>
              </label>
              <label className="flex items-center space-x-3 p-4 border rounded hover:bg-[var(--bg-secondary)] cursor-pointer">
                <input type="checkbox" checked={data.rainwater} onChange={e => updateData({rainwater: e.target.checked})} className="w-5 h-5" />
                <div>
                  <div className="font-medium">Rainwater Harvesting</div>
                  <div className="text-sm text-[var(--text-secondary)]">Eligible for 3% tax reduction</div>
                </div>
              </label>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 fade-in">
            <h3 className="text-xl font-bold border-b pb-4">Upload Documents</h3>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/3">
                <h4 className="font-medium mb-2">Required:</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>{data.files.length > 0 ? '✓' : '✗'} Land Deed</li>
                  <li>{data.files.length > 1 ? '✓' : '✗'} Site Plan</li>
                  <li>{data.files.length > 2 ? '✓' : '✗'} Architectural Plan</li>
                </ul>
              </div>
              <div className="w-full md:w-2/3">
                <DocumentUpload onUploadComplete={(files) => updateData({ files })} />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6 fade-in">
            <h3 className="text-xl font-bold border-b pb-4">Review & Submit</h3>
            <div className="space-y-4 text-sm bg-[var(--bg-secondary)] p-6 rounded-lg mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div><span className="font-medium text-[var(--text-secondary)]">Project Name:</span> {data.projectName}</div>
                <div><span className="font-medium text-[var(--text-secondary)]">Type:</span> {data.buildingType}</div>
                <div><span className="font-medium text-[var(--text-secondary)]">Area:</span> {data.landArea} sqft</div>
                <div><span className="font-medium text-[var(--text-secondary)]">Docs:</span> {data.files.length} uploaded</div>
              </div>
            </div>
            
            <label className="flex items-start space-x-3">
              <input type="checkbox" className="w-5 h-5 mt-0.5" />
              <div className="text-sm text-[var(--text-secondary)]">
                I declare that all information provided is true and accurate. I agree to the terms and conditions set forth by the planning authority.
              </div>
            </label>
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button 
          onClick={prevStep} 
          disabled={step === 1 || loading}
          className="px-6 py-2 border rounded shadow-sm hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50"
        >
          Previous
        </button>

        {step < 5 ? (
          <button 
            onClick={nextStep}
            disabled={(step === 1 && !isValidStep1) || (step === 2 && !isValidStep2)}
            className="px-6 py-2 bg-green-700 hover:bg-green-800 text-white font-medium rounded shadow-sm disabled:opacity-50 disabled:bg-gray-400"
          >
            Next
          </button>
        ) : (
          <button 
            onClick={submit}
            disabled={loading}
            className="px-8 py-2 bg-green-700 hover:bg-green-800 text-white font-bold rounded shadow-md disabled:opacity-50 flex items-center"
          >
            {loading ? 'Submitting...' : 'Submit Application'}
          </button>
        )}
      </div>
    </div>
  );
}
