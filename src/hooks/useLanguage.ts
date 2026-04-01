import { useState, useEffect } from 'react';
import i18n from '@/i18n/config';

export const useLanguage = () => {
  const [language, setLanguage] = useState<string>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('language', language);
      i18n.changeLanguage(language);
    }
  }, [language, mounted]);

  return { language, setLanguage, mounted };
};
