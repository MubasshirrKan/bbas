"use client";

import { useState, useRef } from 'react';

export function DocumentUpload({ 
  onUploadComplete, 
  title = "Drag documents here or click to browse" 
}: { 
  onUploadComplete: (files: File[]) => void,
  title?: string
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const processFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;
    const validFiles = Array.from(newFiles).filter(file => {
      // Must be PDF, JPG, PNG
      const isTypeValid = ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type);
      // Max 10MB
      const isSizeValid = file.size <= 10 * 1024 * 1024;
      return isTypeValid && isSizeValid;
    });

    const updated = [...files, ...validFiles];
    setFiles(updated);
    onUploadComplete(updated);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    processFiles(e.target.files);
  };

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onUploadComplete(updated);
  };

  return (
    <div className="space-y-4">
      <div 
        className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition-colors text-center
          ${isDragging 
            ? 'border-green-500 bg-green-50 dark:bg-green-900/10' 
            : 'border-[var(--border-color)] hover:border-green-500 hover:bg-gray-50 dark:hover:bg-gray-800'
          }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <span className="text-4xl mb-4">📁</span>
        <h3 className="text-lg font-medium mb-1">{title}</h3>
        <p className="text-sm text-[var(--text-secondary)] mb-2">Accepts PDF, JPG, PNG. Max 10MB per file.</p>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          multiple 
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleChange}
        />
      </div>

      {files.length > 0 && (
        <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg p-4">
          <h4 className="font-medium mb-3">Uploaded Documents: {files.length}</h4>
          <ul className="space-y-3">
            {files.map((f, i) => (
              <li key={i} className="flex justify-between items-center p-3 bg-[var(--bg-secondary)] rounded border border-[var(--border-color)]">
                <div className="flex items-center space-x-3">
                  <span className="text-green-600">✓</span>
                  <span className="text-sm font-medium">{f.name}</span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {(f.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                  <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded-full border border-yellow-200">
                    Pending verification
                  </span>
                </div>
                <button 
                  onClick={() => removeFile(i)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
