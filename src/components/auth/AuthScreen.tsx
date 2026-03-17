import React, { useState } from 'react';
import { ArrowLeft, User, Mail, Lock, Phone, Calendar, PhoneCall } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type AuthMode = 'login' | 'signup';

interface AuthScreenProps {
  onBack: () => void;
  onSuccess: () => void; // Called when successfully authenticated
}

export function AuthScreen({ onBack, onSuccess }: AuthScreenProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<AuthMode>('login');
  
  // State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup') {
      if (!fullName.trim() || !email.trim() || !phone.trim() || !dob.trim() || !emergencyContact.trim() || !password || !confirmPassword) {
        setError('Please fill in all required fields.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      // Demo mock success
      onSuccess();
    } else {
      if (!email.trim() || !password) {
        setError('Please enter your email and password.');
        return;
      }
      // Demo mock success
      onSuccess();
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setError('');
    // Clear passwords
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-4">
      
      {/* Back to Home Button */}
      <button 
        onClick={onBack}
        className="absolute top-[84px] left-4 md:left-8 flex items-center gap-2 text-ink-3 dark:text-ink-4 hover:text-ink dark:hover:text-surface transition-colors rounded-full px-4 py-2 hover:bg-surface-2 dark:hover:bg-ink p-2"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Back to Home</span>
      </button>

      <div className="w-full max-w-md bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-[32px] p-8 md:p-10 shadow-sm relative overflow-hidden transition-all duration-300">
        
        {/* Decorative Top Blur */}
        <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-blue-mid/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center mb-8 relative z-10">
          <h1 className="text-2xl md:text-3xl font-bold text-ink dark:text-surface mb-2 tracking-tight">
            {mode === 'login' ? 'Welcome back' : 'Create an account'}
          </h1>
          <p className="text-[15px] text-ink-4 dark:text-ink-3">
            {mode === 'login' 
              ? 'Enter your details to access your dashboard.' 
              : 'Sign up to safely store your processed discharge papers.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 relative z-10">
          
          {error && (
            <div className="p-3 rounded-xl bg-red-bg dark:bg-red-900/20 border border-red-border dark:border-red-900/50 text-red dark:text-red-400 text-[13px] font-medium text-center">
              {error}
            </div>
          )}

          {mode === 'signup' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-bold text-ink-3 dark:text-ink-4 uppercase tracking-wider pl-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-ink-4 dark:text-ink-3/50" />
                </div>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-[52px] pl-11 pr-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-bold text-ink-3 dark:text-ink-4 uppercase tracking-wider pl-1">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-ink-4 dark:text-ink-3/50" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[52px] pl-11 pr-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>

          {mode === 'signup' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-bold text-ink-3 dark:text-ink-4 uppercase tracking-wider pl-1">Phone Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-ink-4 dark:text-ink-3/50" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-[52px] pl-11 pr-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-bold text-ink-3 dark:text-ink-4 uppercase tracking-wider pl-1">Date of Birth</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-ink-4 dark:text-ink-3/50" />
                </div>
                <input
                  type="text"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full h-[52px] pl-11 pr-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all"
                  placeholder="DD/MM/YYYY"
                />
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-bold text-ink-3 dark:text-ink-4 uppercase tracking-wider pl-1">Emergency Contact Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <PhoneCall className="h-5 w-5 text-ink-4 dark:text-ink-3/50" />
                </div>
                <input
                  type="tel"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="w-full h-[52px] pl-11 pr-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
          )}


          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between pl-1">
              <label className="text-[13px] font-bold text-ink-3 dark:text-ink-4 uppercase tracking-wider">Password</label>
              {mode === 'login' && (
                <a href="#" className="text-[13px] font-medium text-blue-mid hover:text-blue-600 transition-colors">Forgot password?</a>
              )}
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-ink-4 dark:text-ink-3/50" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[52px] pl-11 pr-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          {mode === 'signup' && (
             <div className="flex flex-col gap-1.5">
             <label className="text-[13px] font-bold text-ink-3 dark:text-ink-4 uppercase tracking-wider pl-1">Confirm Password</label>
             <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                 <Lock className="h-5 w-5 text-ink-4 dark:text-ink-3/50" />
               </div>
               <input
                 type="password"
                 value={confirmPassword}
                 onChange={(e) => setConfirmPassword(e.target.value)}
                 className="w-full h-[52px] pl-11 pr-4 rounded-xl border border-border dark:border-ink-3 bg-surface dark:bg-[#0a0f18] text-ink dark:text-surface focus:outline-none focus:ring-2 focus:ring-blue-mid/20 focus:border-blue-mid transition-all"
                 placeholder="••••••••"
               />
             </div>
           </div>
          )}

          <button 
            type="submit"
            className="w-full h-[52px] mt-2 bg-blue-mid hover:bg-blue-600 text-white font-bold rounded-xl transition-colors shadow-sm active:scale-[0.98]"
          >
            {mode === 'login' ? 'Log In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <p className="text-[14px] text-ink-4 dark:text-ink-3">
            {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={toggleMode}
              className="font-bold text-ink dark:text-surface hover:text-blue-mid dark:hover:text-blue-400 transition-colors"
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}
