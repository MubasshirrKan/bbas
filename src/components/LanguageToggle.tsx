"use client";

import { useLanguage } from '@/hooks/useLanguage';

export const LanguageToggle = () => {
  const { language, setLanguage, mounted } = useLanguage();
  
  if (!mounted) return <div className="w-24 h-8" />;
  
  return (
    <select 
      value={language} 
      onChange={(e) => setLanguage(e.target.value)}
      className="bg-transparent border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
    >
      <option className="text-black" value="en">English</option>
      <option className="text-black" value="bn">বাংলা</option>
    </select>
  );
};
