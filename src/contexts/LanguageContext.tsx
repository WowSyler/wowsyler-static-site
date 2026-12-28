'use client';
import React, { createContext, useContext } from 'react';
import en from '@/translations/en.json';
import tr from '@/translations/tr.json';

type Locale = 'en' | 'tr';
type Translations = typeof en;

interface LanguageContextType {
  locale: Locale;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

interface LanguageProviderProps {
  children: React.ReactNode;
  /** Locale derived from the URL segment — provided by the [locale] layout. */
  locale: Locale;
}

export function LanguageProvider({ children, locale }: LanguageProviderProps) {
  const t = locale === 'en' ? en : tr;

  return (
    <LanguageContext.Provider value={{ locale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
