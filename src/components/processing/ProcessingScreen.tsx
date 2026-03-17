import React, { useEffect, useState } from 'react';
import { Shield, Check, Circle, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DischargeData } from '../../types/discharge';
import { DEMO_DATA } from '../../data/sample';

interface ProcessingScreenProps {
  fileName?: string;
  isDemo: boolean;
  onComplete: (data: DischargeData) => void;
}

export function ProcessingScreen({ fileName, isDemo, onComplete }: ProcessingScreenProps) {
  const { t } = useTranslation();

  const STEPS = [
    t('processing.steps.uploading'),
    t('processing.steps.reading'),
    t('processing.steps.organizing'),
    t('processing.steps.creating')
  ];

  const NOTICES = [
    t('processing.notices.simplifying'),
    t('processing.notices.unclear'),
    t('processing.notices.private'),
    t('processing.notices.ready')
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [noticeIndex, setNoticeIndex] = useState(0);
  const [fadeNotice, setFadeNotice] = useState(false);

  useEffect(() => {
    // Timings definition
    const timings = [
      { start: 700, end: 1550 },
      { start: 1700, end: 2550 },
      { start: 2900, end: 3750 },
      { start: 4100, end: 4950 }
    ];

    const timeouts: number[] = [];

    timings.forEach((timing, i) => {
      // Step start
      timeouts.push(setTimeout(() => {
        setCurrentStep(i);
        
        // Update notice with fade
        setFadeNotice(true);
        setTimeout(() => {
          setNoticeIndex(i);
          setFadeNotice(false);
        }, 300); // 300ms fade out before changing text
      }, timing.start));

      // Step end
      timeouts.push(setTimeout(() => {
        setCompletedSteps(prev => [...prev, i]);
      }, timing.end));
    });

    // Final completion
    timeouts.push(setTimeout(() => {
      onComplete(DEMO_DATA['en']);
    }, 5200));

    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 bg-surface dark:bg-[#0a0f18] transition-colors duration-200">
      <div className="w-full max-w-md bg-surface dark:bg-ink rounded-xl shadow-lg border border-border dark:border-ink-3 p-8 flex flex-col pt-10 transition-colors duration-200">
        
        {/* Animated Orb */}
        <div className="w-16 h-16 bg-blue-light rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(29,95,212,0.3)] animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]">
          <Shield className="w-8 h-8 text-blue-mid" />
        </div>

        {/* Header Strings */}
        <h2 className="text-xl font-semibold text-center text-ink dark:text-surface mb-1">
          {isDemo ? t('processing.loading') : t('processing.analyzing')}
        </h2>
        {fileName && (
          <p className="text-sm text-ink-4 dark:text-ink-3 text-center mb-8 truncate max-w-xs mx-auto">
            {fileName}
          </p>
        )}
        {!fileName && <div className="mb-8"></div>}

        {/* Steps */}
        <div className="flex flex-col gap-4 mb-8">
          {STEPS.map((stepText, i) => {
            const isCompleted = completedSteps.includes(i);
            const isActive = currentStep === i && !isCompleted;
            const isWaiting = !isActive && !isCompleted;

            return (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-lg transition-colors duration-300 ${
                isActive ? 'bg-blue-soft/40 dark:bg-blue-900/40' : 
                isCompleted ? 'bg-green-bg/50 dark:bg-green-900/30' : 
                'bg-surface-2 dark:bg-ink-2'
              }`}>
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                  isActive ? 'bg-blue-light dark:bg-blue-900' : 
                  isCompleted ? 'bg-green-bg dark:bg-green-900/50' : 
                  'bg-surface-3 dark:bg-ink-3'
                }`}>
                  {isCompleted ? (
                    <Check className="w-4 h-4 text-green" />
                  ) : isActive ? (
                    <Loader2 className="w-4 h-4 text-blue-mid animate-spin" />
                  ) : (
                    <Circle className="w-4 h-4 text-ink-4" />
                  )}
                </div>
                <span className={`text-sm font-medium ${
                  isActive ? 'text-blue-mid dark:text-blue-400' : 
                  isCompleted ? 'text-green dark:text-green-400' : 
                  'text-ink-4 dark:text-ink-3'
                }`}>
                  {stepText}
                </span>
              </div>
            );
          })}
        </div>

        {/* Rotating Notice Box */}
        <div className="mt-auto pt-4 border-t border-border dark:border-ink-3 transition-colors duration-200">
          <div className="bg-blue-light/50 dark:bg-blue-900/20 border-l-4 border-blue-mid p-4 rounded-r-md">
            <p className={`text-xs text-blue-mid dark:text-blue-400 font-medium leading-relaxed transition-opacity duration-300 ${fadeNotice ? 'opacity-0' : 'opacity-100'}`}>
              {NOTICES[noticeIndex]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
