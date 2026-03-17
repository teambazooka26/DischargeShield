import React, { useState, useEffect, useRef } from 'react';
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
import { SosScreen } from './components/sos/SosScreen';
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
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Cleanup speech on unmount or screen change
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [screen]);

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
    window.speechSynthesis.cancel();
  };

  const handleAudio = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      showToast("Audio stopped.");
      return;
    }

    const data = isDemo ? (DEMO_DATA[i18n.language as keyof typeof DEMO_DATA] || DEMO_DATA['en']) : dischargeData;
    if (!data) return;

    showToast("Playing audio summary…");

    // Construct text to read
    const parts = [];
    
    // 1. Health Plan (Todays Actions)
    if (data.todaysActions && data.todaysActions.length > 0) {
      parts.push(i18n.language === 'en' ? 'Simplified Health Plan.' : i18n.language === 'hi' ? 'सरल स्वास्थ्य योजना.' : 'எளிமையான ஆரோக்கிய திட்டம்.');
      data.todaysActions.forEach(a => parts.push(`${a.time}: ${a.text}.`));
    }
    
    // 2. Medicines
    if (data.medicines && data.medicines.length > 0) {
      parts.push(i18n.language === 'en' ? 'Medicines.' : i18n.language === 'hi' ? 'दवाइयाँ.' : 'மருந்துகள்.');
      data.medicines.forEach(m => parts.push(`${m.name}, ${m.dose}, ${m.when}. ${m.purpose}.`));
    }

    // 3. Do's and Dont's
    if (data.activity) {
      parts.push(i18n.language === 'en' ? "Do's and Don'ts." : i18n.language === 'hi' ? 'क्या करें और क्या न करें.' : 'செய்ய வேண்டியவை மற்றும் செய்யக்கூடாதவை.');
      if (data.activity.encouraged && data.activity.encouraged.length > 0) {
        parts.push(i18n.language === 'en' ? "Do:" : i18n.language === 'hi' ? "करें:" : "செய்யவும்:");
        data.activity.encouraged.forEach(e => parts.push(e + '.'));
      }
      if (data.activity.avoid && data.activity.avoid.length > 0) {
        parts.push(i18n.language === 'en' ? "Don't:" : i18n.language === 'hi' ? "न करें:" : "தவிர்க்கவும்:");
        data.activity.avoid.forEach(a => parts.push(a + '.'));
      }
    }

    // 4. SOS
    if (data.emergencySigns && data.emergencySigns.length > 0) {
      parts.push(i18n.language === 'en' ? 'When to call SOS.' : i18n.language === 'hi' ? 'आपातकालीन संकेत.' : 'அவசர அறிகுறிகள்.');
      data.emergencySigns.forEach(e => parts.push(e + '.'));
    }

    const textToSpeak = parts.join(' ');
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    // Map i18n language to BCP 47 language tag
    if (i18n.language === 'hi') utterance.lang = 'hi-IN';
    else if (i18n.language === 'ta') utterance.lang = 'ta-IN';
    else utterance.lang = 'en-IN'; // Default to Indian English or fallback to en-US based on browser voices

    // Optional: try to find a female/natural voice for the language
    const voices = window.speechSynthesis.getVoices();
    const targetVoice = voices.find(v => v.lang.includes(utterance.lang) && (v.name.includes('Female') || v.name.includes('Natural')));
    if (targetVoice) utterance.voice = targetVoice;

    synthRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const isLanding = screen === 'landing';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${screen === 'dashboard' ? 'bg-surface-2 dark:bg-[#0a0f18]' : 'bg-surface dark:bg-ink'}`}>
      {!isLanding && (
        <Navbar 
          showTools={screen === 'dashboard'} 
          isLoggedIn={isLoggedIn}
          isDarkMode={isDarkMode}
          toggleDark={() => setIsDarkMode(!isDarkMode)}
          currentLang={i18n.language}
          onLanguageChange={handleLanguageChange}
          onAudio={handleAudio}
          onDownload={() => showToast("Downloading PDF summary…")}
          onShare={() => showToast("Share link copied!")}
          onHome={() => setScreen('landing')}
          onAuth={() => isLoggedIn ? setScreen('account') : setScreen('auth')}
          onSummary={() => isLoggedIn ? handleDemo() : setScreen('auth')}
          onUploadDocs={() => isLoggedIn ? setScreen('upload') : setScreen('auth')}
          onSos={() => setScreen('sos')}
        />
      )}
      
      <div className="flex-1 flex flex-col">
        {screen === 'landing' && (
          <LandingPage
            isLoggedIn={isLoggedIn}
            onUpload={handleUpload}
            onDemo={handleDemo}
            onAuth={() => isLoggedIn ? setScreen('account') : setScreen('auth')}
            onUploadDocs={() => isLoggedIn ? setScreen('upload') : setScreen('auth')}
            onSummary={() => isLoggedIn ? handleDemo() : setScreen('auth')}
            onHome={() => setScreen('landing')}
            onSos={() => setScreen('sos')}
          />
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
              showToast('Login successful!');
              setScreen('landing');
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

        {screen === 'sos' && (
          <SosScreen onBack={() => setScreen('landing')} />
        )}
      </div>

      {!isLanding && <Footer />}

      {toastMessage && (
        <Toast message={toastMessage} onClose={hideToast} />
      )}
    </div>
  );
}

export default App;
