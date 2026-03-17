import React from 'react';
import { 
  Volume2, Download, Share2, Sun, Moon, Globe
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface NavbarProps {
  showTools?: boolean;
  isLoggedIn: boolean;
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
  onSos?: () => void;
}

export function Navbar({ 
  showTools = false, isLoggedIn, isDarkMode, toggleDark, currentLang, onLanguageChange,
  onAudio, onDownload, onShare, onHome, onAuth, onSummary, onUploadDocs, onSos
}: NavbarProps) {
  const { t } = useTranslation();

  const navLinks = [
    { label: 'Home', action: onHome },
    { label: 'Upload Documents', action: onUploadDocs },
    { label: 'Summary', action: onSummary },
    { label: 'Account', action: onAuth },
  ];

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50, height: 76,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px',
        background: 'rgba(7,8,15,0.88)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        fontFamily: "'DM Sans',sans-serif",
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={onHome}>
          <div style={{ width: 38, height: 38, flexShrink: 0 }}>
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 38, height: 38 }}>
              <path d="M24 3L6 10v12c0 10 7.5 19.4 18 22 10.5-2.6 18-12 18-22V10L24 3z" fill="#b8d4e8" stroke="#4a7fa5" strokeWidth="1.5" strokeLinejoin="round"/>
              <rect x="13" y="8" width="20" height="26" rx="2" fill="white" stroke="#1a1a2e" strokeWidth="1.6"/>
              <path d="M29 8 L33 12 L29 12 Z" fill="#e0e8f0" stroke="#1a1a2e" strokeWidth="1.2"/>
              <rect x="16" y="13" width="5" height="5" rx="0.8" fill="#3b82f6"/>
              <line x1="23" y1="14" x2="30" y2="14" stroke="#1a1a2e" strokeWidth="1.4" strokeLinecap="round"/>
              <line x1="23" y1="17" x2="30" y2="17" stroke="#1a1a2e" strokeWidth="1.4" strokeLinecap="round"/>
              <path d="M16 22 l1.5 1.5 2.5-2.5" stroke="#1a1a2e" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <line x1="22" y1="22.5" x2="30" y2="22.5" stroke="#1a1a2e" strokeWidth="1.3" strokeLinecap="round"/>
              <path d="M16 26.5 l1.5 1.5 2.5-2.5" stroke="#1a1a2e" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <line x1="22" y1="27" x2="30" y2="27" stroke="#1a1a2e" strokeWidth="1.3" strokeLinecap="round"/>
              <path d="M30 30 l-6 2.5c0 4 2.5 7 6 8 3.5-1 6-4 6-8L30 30z" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.2" strokeLinejoin="round"/>
              <line x1="30" y1="34" x2="30" y2="39" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              <line x1="27.5" y1="36.5" x2="32.5" y2="36.5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: '#f5ede0', letterSpacing: -0.3 }}>DischargeShield</span>
        </div>

        {/* Center nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              style={{ padding: '8px 16px', fontSize: 15, fontWeight: 500, color: 'rgba(245,237,224,0.55)', background: 'none', border: 'none', borderRadius: 8, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", transition: 'color 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#f5ede0'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(128,128,128,0.1)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(245,237,224,0.55)'; (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {showTools && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginRight: 12 }}>
              <button onClick={onAudio} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(245,237,224,0.5)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans',sans-serif" }}>
                <Volume2 size={15} /> {t('dashboard.listen')}
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(245,237,224,0.5)', cursor: 'pointer', fontSize: 13 }}>
                <Globe size={15} />
                <select value={currentLang} onChange={e => onLanguageChange(e.target.value)} style={{ background: 'transparent', color: 'rgba(245,237,224,0.5)', border: 'none', outline: 'none', cursor: 'pointer', fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>
                  <option value="en" style={{ background: '#0a0f18' }}>English</option>
                  <option value="hi" style={{ background: '#0a0f18' }}>हिंदी</option>
                  <option value="ta" style={{ background: '#0a0f18' }}>தமிழ்</option>
                </select>
              </div>
              <button onClick={onDownload} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(245,237,224,0.5)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans',sans-serif" }}>
                <Download size={15} /> {t('dashboard.download')}
              </button>
              <button onClick={onShare} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(245,237,224,0.5)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans',sans-serif" }}>
                <Share2 size={15} /> {t('dashboard.share')}
              </button>
            </div>
          )}

          {isLoggedIn ? (
            <>
              <button onClick={onSos} style={{ padding: '9px 18px', fontSize: 14, fontWeight: 700, color: '#ef4444', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
                SOS
              </button>
              <button onClick={onAuth} style={{ padding: '9px 20px', fontSize: 14, fontWeight: 600, color: '#f5ede0', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
                Profile
              </button>
            </>
          ) : (
            <button onClick={onAuth} style={{ padding: '9px 20px', fontSize: 14, fontWeight: 600, color: '#f5ede0', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
              Login / Sign up
            </button>
          )}

          <button onClick={toggleDark} title="Toggle theme" style={{ width: 42, height: 42, borderRadius: 10, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.07)', color: '#f5ede0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
    </>
  );
}
