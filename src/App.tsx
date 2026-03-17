import React, { useState, useEffect } from 'react';
import { AppScreen, DischargeData } from './types/discharge';
import { DEMO_DATA } from './data/sample';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './components/landing/LandingPage';
import { ProcessingScreen } from './components/processing/ProcessingScreen';
import { DashboardScreen } from './components/dashboard/DashboardScreen';
import { AuthScreen } from './components/auth/AuthScreen';
import { UploadScreen } from './components/upload/UploadScreen';
import { AccountScreen } from './components/account/AccountScreen';
import { Toast, useToast } from './components/ui/Toast';
import { useTranslation } from 'react-i18next';

function App() {
  const { i18n } = useTranslation();
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [dischargeData, setDischargeData] = useState<DischargeData | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const { toastMessage, showToast, hideToast } = useToast();

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleUpload = (file: File) => {
    setUploadedFile(file);
    setIsDemo(false);
    setScreen('processing');
  };

  const handleDemo = () => {
    setUploadedFile(null);
    setIsDemo(true);
    setScreen('processing');
  };

  const handleProcessingComplete = (data: DischargeData) => {
    setDischargeData(data);
    setScreen('dashboard');
  };

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    const langNames: Record<string, string> = { en: "English", hi: "हिंदी", ta: "தமிழ்" };
    showToast(`Language changed to ${langNames[lang]}`);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${screen === 'dashboard' ? 'bg-surface-2 dark:bg-[#0a0f18]' : 'bg-surface dark:bg-ink'}`}>
      <Navbar 
        showTools={screen === 'dashboard'} 
        isDarkMode={isDarkMode}
        toggleDark={() => setIsDarkMode(!isDarkMode)}
        currentLang={i18n.language}
        onLanguageChange={handleLanguageChange}
        onAudio={() => showToast("Playing audio summary…")}
        onDownload={() => showToast("Downloading PDF summary…")}
        onShare={() => showToast("Share link copied!")}
        onHome={() => setScreen('landing')}
        onAuth={() => isLoggedIn ? setScreen('account') : setScreen('auth')}
        onSummary={handleDemo}
        onUploadDocs={() => setScreen('upload')}
      />
      
      <div className="flex-1 flex flex-col">
        {screen === 'landing' && (
          <LandingPage onUpload={handleUpload} onDemo={handleDemo} />
        )}

        {screen === 'processing' && (
          <ProcessingScreen 
            fileName={uploadedFile?.name} 
            isDemo={isDemo} 
            onComplete={handleProcessingComplete} 
          />
        )}

        {screen === 'dashboard' && (isDemo ? true : dischargeData) && (
          <div className="flex-1 flex flex-col animate-[fadeIn_0.5s_ease-out]">
            <DashboardScreen data={isDemo ? (DEMO_DATA[i18n.language as keyof typeof DEMO_DATA] || DEMO_DATA['en']) : dischargeData!} />
          </div>
        )}

        {screen === 'auth' && (
          <AuthScreen 
            onBack={() => setScreen('landing')}
            onSuccess={() => {
              setIsLoggedIn(true);
              showToast('Logged in successfully!');
              setScreen('account');
            }}
          />
        )}

        {screen === 'upload' && (
          <UploadScreen
            onUpload={handleUpload}
            onSample={handleDemo}
            onBack={() => setScreen('landing')}
          />
        )}

        {screen === 'account' && (
          <AccountScreen
            onBack={() => setScreen('landing')}
            onLogout={() => {
              setIsLoggedIn(false);
              showToast('Logged out successfully.');
              setScreen('landing');
            }}
          />
        )}
      </div>

      <Footer />

      {toastMessage && (
        <Toast message={toastMessage} onClose={hideToast} />
      )}
    </div>
  );
}

export default App;
