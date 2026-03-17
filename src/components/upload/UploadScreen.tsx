import React, { useState, useRef } from 'react';
import { Upload, FileText, ArrowLeft, Download } from 'lucide-react';

interface UploadScreenProps {
  onUpload: (file: File) => void;
  onSample: () => void;
  onBack: () => void;
}

export function UploadScreen({ onUpload, onSample, onBack }: UploadScreenProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onUpload(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUpload(file);
  };

  const sampleDocs = [
    { name: 'Hospital Discharge Summary', desc: 'Complete discharge report with diagnosis and procedures', file: '/sample-discharge-summary.pdf', color: 'blue' },
    { name: 'Prescription', desc: 'Detailed medication list with dosages and instructions', file: '/sample-prescription.pdf', color: 'emerald' },
    { name: 'Lab Test Report', desc: 'Blood investigation results with reference ranges', file: '/sample-lab-report.pdf', color: 'amber' },
    { name: 'Follow-Up Schedule', desc: 'Post-discharge recovery plan and appointments', file: '/sample-followup-schedule.pdf', color: 'violet' },
  ];

  const colorMap: Record<string, { bg: string; icon: string; border: string }> = {
    blue:    { bg: 'bg-blue-light dark:bg-blue-900/30', icon: 'text-blue-mid dark:text-blue-400', border: 'hover:border-blue-mid/40 dark:hover:border-blue-400/30' },
    emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', icon: 'text-emerald-600 dark:text-emerald-400', border: 'hover:border-emerald-400/40 dark:hover:border-emerald-400/30' },
    amber:   { bg: 'bg-amber-50 dark:bg-amber-900/20', icon: 'text-amber-600 dark:text-amber-400', border: 'hover:border-amber-400/40 dark:hover:border-amber-400/30' },
    violet:  { bg: 'bg-violet-50 dark:bg-violet-900/20', icon: 'text-violet-600 dark:text-violet-400', border: 'hover:border-violet-400/40 dark:hover:border-violet-400/30' },
  };

  return (
    <div className="min-h-[calc(100vh-100px)] flex flex-col items-center px-4 py-12">

      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-[90px] left-4 md:left-8 flex items-center gap-2 text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-surface transition-colors rounded-full px-4 py-2 hover:bg-surface-2 dark:hover:bg-ink-2/50"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Back to Home</span>
      </button>

      <div className="w-full max-w-2xl flex flex-col gap-6 mt-8">

        {/* Title */}
        <div className="text-center mb-4">
          <h1 className="text-3xl md:text-4xl font-bold text-ink dark:text-surface tracking-tight mb-3">
            Upload Documents
          </h1>
          <p className="text-ink-4 dark:text-ink-3 text-[16px] max-w-md mx-auto leading-relaxed">
            Upload your discharge paper and we'll turn it into a simple recovery plan.
          </p>
        </div>

        {/* Drag & Drop Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            w-full rounded-3xl border-2 border-dashed cursor-pointer 
            transition-all duration-300 ease-out
            flex flex-col items-center justify-center py-16 px-8
            ${isDragging 
              ? 'border-blue-mid bg-blue-light/60 dark:bg-blue-900/20 dark:border-blue-400 scale-[1.01]' 
              : 'border-blue-soft dark:border-ink-3 bg-blue-light/30 dark:bg-ink/50 hover:border-blue-mid dark:hover:border-blue-400/50 hover:bg-blue-light/50 dark:hover:bg-ink/70'
            }
          `}
        >
          <div className={`
            w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300
            ${isDragging 
              ? 'bg-blue-mid/20 dark:bg-blue-400/20' 
              : 'bg-blue-soft/60 dark:bg-ink-2/50'
            }
          `}>
            <Upload className={`w-7 h-7 transition-colors duration-300 ${isDragging ? 'text-blue-mid dark:text-blue-400' : 'text-blue-mid/70 dark:text-blue-400/50'}`} />
          </div>

          <h2 className="text-xl font-bold text-ink dark:text-surface mb-2 tracking-tight">
            Drag & drop your discharge paper here
          </h2>
          <p className="text-ink-4 dark:text-ink-3 text-[15px] mb-4">
            or click to browse your files
          </p>
          <p className="text-ink-4/60 dark:text-ink-3/40 text-[13px]">
            Supports PDF, PNG, JPG · Max 10MB · We don't store your data
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-2">
          <div className="flex-1 h-px bg-border dark:bg-ink-3"></div>
          <span className="text-ink-4 dark:text-ink-3 text-[14px]">or</span>
          <div className="flex-1 h-px bg-border dark:bg-ink-3"></div>
        </div>

        {/* Sample Paper Card */}
        <button
          onClick={onSample}
          className="w-full flex items-center gap-5 p-5 rounded-2xl border border-border dark:border-ink-3 bg-surface dark:bg-ink hover:border-blue-mid/40 dark:hover:border-blue-400/30 hover:bg-blue-light/20 dark:hover:bg-ink-2/30 transition-all duration-200 group text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-light dark:bg-blue-900/30 flex items-center justify-center shrink-0 group-hover:bg-blue-soft dark:group-hover:bg-blue-900/50 transition-colors">
            <FileText className="w-6 h-6 text-blue-mid dark:text-blue-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] font-bold text-ink dark:text-surface group-hover:text-blue-mid dark:group-hover:text-blue-400 transition-colors">
              Try with a sample discharge paper
            </span>
            <span className="text-[14px] text-ink-4 dark:text-ink-3 mt-0.5">
              See how DischargeShield simplifies a real-world example
            </span>
          </div>
        </button>

        {/* Download Sample Documents Section */}
        <div className="mt-6">
          <div className="flex items-center gap-3 mb-4">
            <Download className="w-5 h-5 text-ink-3 dark:text-ink-4" />
            <h3 className="text-lg font-bold text-ink dark:text-surface tracking-tight">Download Sample Documents</h3>
          </div>
          <p className="text-[14px] text-ink-4 dark:text-ink-3 mb-5">
            Download these sample medical documents to see what DischargeShield can process.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sampleDocs.map((doc, idx) => {
              const colors = colorMap[doc.color];
              return (
                <a
                  key={idx}
                  href={doc.file}
                  download
                  className={`flex items-start gap-4 p-4 rounded-2xl border border-border dark:border-ink-3 bg-surface dark:bg-ink ${colors.border} hover:shadow-sm transition-all duration-200 group no-underline`}
                >
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <FileText className={`w-5 h-5 ${colors.icon}`} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[14px] font-bold text-ink dark:text-surface leading-tight">{doc.name}</span>
                    <span className="text-[12px] text-ink-4 dark:text-ink-3 mt-1 leading-snug">{doc.desc}</span>
                    <span className={`text-[11px] font-semibold ${colors.icon} mt-2 flex items-center gap-1`}>
                      <Download className="w-3 h-3" /> PDF
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
