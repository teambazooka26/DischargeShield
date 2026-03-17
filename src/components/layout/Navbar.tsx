import React from 'react';
import { 
  Shield, 
  Volume2, 
  Download, 
  Share2,
  Moon,
  Sun,
  Globe
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface NavbarProps {
  showTools?: boolean;
  isDarkMode: boolean;
  toggleDark: () => void;
  currentLang: string;
  onLanguageChange: (lang: string) => void;
  onAudio: () => void;
  onDownload: () => void;
  onShare: () => void;
  onHome?: () => void;
  onAuth?: () => void;
  onSummary?: () => void;
  onUploadDocs?: () => void;
}

export function Navbar({ 
  showTools = false, 
  isDarkMode, 
  toggleDark, 
  currentLang, 
  onLanguageChange,
  onAudio,
  onDownload,
  onShare,
  onHome,
  onAuth,
  onSummary,
  onUploadDocs
}: NavbarProps) {
  const { t } = useTranslation();

  return (
    <nav className="sticky top-0 z-50 py-3 w-full bg-surface/90 dark:bg-ink/90 backdrop-blur-md border-b border-border dark:border-ink-3 flex items-center justify-between px-4 sm:px-8 transition-colors">
      <div className="flex items-center cursor-pointer group">
        <div className="w-20 h-20 shrink-0 flex items-center justify-center z-10 relative transition-transform duration-300 hover:scale-105">
          <img src={isDarkMode ? "/logo-darkmode.png" : "/logo.png"} alt="DischargeShield Logo" className="w-full h-full object-contain drop-shadow-md transition-opacity duration-300" />
        </div>
        <div className="overflow-hidden max-w-0 opacity-0 animate-reveal-text pl-1">
          <span className="font-bold text-[24px] text-ink dark:text-surface tracking-tight whitespace-nowrap block">
            DischargeShield
          </span>
        </div>
      </div>

      {/* Center Navbar Menu */}
      <div className="hidden lg:flex items-center justify-center flex-1 mx-4 gap-6 xl:gap-8">
        {[
          { label: 'Home', action: () => onHome?.() },
          { label: 'Upload Documents', action: () => onUploadDocs?.() },
          { label: 'Summary', action: () => onSummary?.() },
          { label: 'Account', action: () => onAuth?.() },
          { label: 'Login/Sign up', action: () => onAuth?.() },
        ].map((item, idx) => (
          <button
            key={idx}
            onClick={item.action}
            className="text-[14px] font-medium text-ink-3 dark:text-ink-4 hover:text-blue-mid dark:hover:text-blue-400 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-blue-mid dark:after:bg-blue-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </div>
      
      <div className="flex items-center gap-4 md:gap-6 shrink-0">
        {showTools && (
          <div className="hidden md:flex items-center gap-6 mr-4">
            <button onClick={onAudio} className="flex items-center gap-2 text-ink-3 hover:text-ink dark:text-ink-4 dark:hover:text-surface text-sm font-medium transition-colors">
              <Volume2 className="w-4 h-4" />
              {t('dashboard.listen')}
            </button>
            
            <div className="relative group flex items-center gap-2 text-ink-3 hover:text-ink dark:text-ink-4 dark:hover:text-surface text-sm font-medium cursor-pointer transition-colors">
              <Globe className="w-4 h-4" />
              <select 
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="bg-transparent appearance-none cursor-pointer outline-none font-medium pr-4"
                style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
              >
                <option value="en" className="dark:bg-ink text-ink dark:text-surface">English</option>
                <option value="hi" className="dark:bg-ink text-ink dark:text-surface">हिंदी</option>
                <option value="ta" className="dark:bg-ink text-ink dark:text-surface">தமிழ்</option>
              </select>
            </div>

            <button onClick={onDownload} className="flex items-center gap-2 text-ink-3 hover:text-ink dark:text-ink-4 dark:hover:text-surface text-sm font-medium transition-colors">
              <Download className="w-4 h-4" />
              {t('dashboard.download')}
            </button>
            <button onClick={onShare} className="flex items-center gap-2 text-ink-3 hover:text-ink dark:text-ink-4 dark:hover:text-surface text-sm font-medium transition-colors">
              <Share2 className="w-4 h-4" />
              {t('dashboard.share')}
            </button>
          </div>
        )}

        <button 
          onClick={toggleDark}
          className="p-2 text-ink-3 hover:text-ink dark:text-ink-4 dark:hover:text-surface hover:bg-surface-2 dark:hover:bg-ink-2 rounded-full transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </nav>
  );
}
