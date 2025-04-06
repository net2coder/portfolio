
import React, { createContext, useState, useContext, useEffect } from 'react';

interface Language {
  code: string;
  name: string;
  flag: string;
}

export const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
];

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translate: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simple translations example - in a real app, you would load these from files
const translations: Record<string, Record<string, string>> = {
  en: {
    'welcome': 'Welcome',
    'about': 'About',
    'contact': 'Contact',
    'projects': 'Projects',
    'experience': 'Experience'
  },
  es: {
    'welcome': 'Bienvenido',
    'about': 'Sobre mí',
    'contact': 'Contacto',
    'projects': 'Proyectos',
    'experience': 'Experiencia'
  },
  fr: {
    'welcome': 'Bienvenue',
    'about': 'À propos',
    'contact': 'Contact',
    'projects': 'Projets',
    'experience': 'Expérience'
  },
  de: {
    'welcome': 'Willkommen',
    'about': 'Über mich',
    'contact': 'Kontakt',
    'projects': 'Projekte',
    'experience': 'Erfahrung'
  },
  hi: {
    'welcome': 'स्वागत है',
    'about': 'परिचय',
    'contact': 'संपर्क',
    'projects': 'परियोजनाएं',
    'experience': 'अनुभव'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('portfolio-language');
    if (savedLanguage) {
      const parsed = JSON.parse(savedLanguage);
      return parsed;
    }
    return languages[0]; // Default to English
  });

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    localStorage.setItem('portfolio-language', JSON.stringify(newLanguage));
    document.documentElement.lang = newLanguage.code;
  };

  const translate = (key: string): string => {
    return translations[language.code]?.[key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language.code;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translate }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
