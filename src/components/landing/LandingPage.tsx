import React, { useState, useRef } from 'react';
import { 
  Shield, 
  Upload,
  FileText,
  FileSearch,
  Pill,
  CalendarCheck,
  AlertTriangle,
  Users,
  Languages
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface LandingPageProps {
  onUpload: (file: File) => void;
  onDemo: () => void;
}

export function LandingPage({ onUpload, onDemo }: LandingPageProps) {
  const { t } = useTranslation();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files[0]);
    }
  };

  // Scroll to upload section when clicking hero upload button
  const scrollToUpload = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      title: t('landing.feat1Title'),
      description: t('landing.feat1Desc'),
      icon: <FileSearch className="w-5 h-5 text-blue-mid" />
    },
    {
      title: t('landing.feat2Title'),
      description: t('landing.feat2Desc'),
      icon: <Pill className="w-5 h-5 text-blue-mid" />
    },
    {
      title: t('landing.feat3Title'),
      description: t('landing.feat3Desc'),
      icon: <CalendarCheck className="w-5 h-5 text-blue-mid" />
    },
    {
      title: t('landing.feat4Title'),
      description: t('landing.feat4Desc'),
      icon: <AlertTriangle className="w-5 h-5 text-blue-mid" />
    },
    {
      title: t('landing.feat5Title'),
      description: t('landing.feat5Desc'),
      icon: <Users className="w-5 h-5 text-blue-mid" />
    },
    {
      title: t('landing.feat6Title'),
      description: t('landing.feat6Desc'),
      icon: <Languages className="w-5 h-5 text-blue-mid" />
    }
  ];

  return (
    <div className="min-h-screen bg-surface dark:bg-ink flex flex-col items-center pt-24 pb-24 transition-colors">
      
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-4 flex flex-col items-center text-center w-full mb-32">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-soft/50 dark:bg-blue-900/40 rounded-full mb-8">
          <Shield className="w-4 h-4 text-blue-mid dark:text-blue-400" />
          <span className="text-xs font-semibold text-blue-mid dark:text-blue-400 tracking-wide">
            {t('landing.eyebrow')}
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-ink dark:text-surface tracking-tight mb-6 max-w-3xl leading-[1.15]">
          {t('landing.title')}
        </h1>

        <p className="text-lg md:text-xl text-ink-3 dark:text-ink-4 mb-10 max-w-2xl leading-relaxed">
          {t('landing.subtitle')}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
          <button 
            onClick={scrollToUpload}
            className="w-full sm:w-auto px-6 py-3.5 bg-blue-mid hover:bg-blue-600 dark:hover:bg-blue-500 text-white font-medium rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2 text-[15px]"
          >
            {t('landing.uploadBtn')}
          </button>
          <button 
            onClick={onDemo}
            className="w-full sm:w-auto px-6 py-3.5 bg-surface-2 hover:bg-surface-3 dark:bg-ink-2 dark:hover:bg-ink-3 text-ink dark:text-surface font-medium rounded-lg transition-colors text-[15px]"
          >
            {t('landing.demoBtn')}
          </button>
        </div>


      </div>




      {/* Features Section */}
      <div className="w-full max-w-6xl mx-auto px-4 flex flex-col items-center">
        <p className="text-[11px] font-bold text-blue-mid dark:text-blue-400 uppercase tracking-widest mb-4">
          {t('landing.howItWorks')}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-surface mb-4">
          {t('landing.everythingTitle')}
        </h2>
        <p className="text-[15px] text-ink-4 dark:text-ink-3 text-center max-w-2xl mb-16">
          {t('landing.everythingSub')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-8 hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="font-bold text-ink dark:text-surface text-[17px] mb-3">
                {feature.title}
              </h3>
              <p className="text-[15px] text-ink-4 dark:text-ink-3 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
