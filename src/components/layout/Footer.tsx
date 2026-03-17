import React from 'react';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-surface dark:bg-[#0a0f18] border-t border-border dark:border-ink-3 py-8 text-center px-4 transition-colors duration-200">
      <div className="max-w-3xl mx-auto flex flex-col gap-1">
        <p className="text-xs text-ink-3 dark:text-ink-4">
          {t('footer.simplified')}
        </p>
        <p className="text-xs text-ink-4 dark:text-ink-3">
          {t('footer.onlyInstructions')}
        </p>
      </div>
    </footer>
  );
}
