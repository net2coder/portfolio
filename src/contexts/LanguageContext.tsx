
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

// Simple translations example
const translations: Record<string, Record<string, string>> = {
  en: {
    'welcome': 'Welcome',
    'about': 'About',
    'contact': 'Contact',
    'projects': 'Projects',
    'experience': 'Experience',
    'portfolio': 'Portfolio',
    'hello': 'Hello, my name is',
    'i-build': 'I build things for the web',
    'view-projects': 'View Projects',
    'contact-me': 'Contact Me'
  },
  es: {
    'welcome': 'Bienvenido',
    'about': 'Sobre mí',
    'contact': 'Contacto',
    'projects': 'Proyectos',
    'experience': 'Experiencia',
    'portfolio': 'Portafolio',
    'hello': 'Hola, mi nombre es',
    'i-build': 'Construyo cosas para la web',
    'view-projects': 'Ver Proyectos',
    'contact-me': 'Contáctame'
  },
  fr: {
    'welcome': 'Bienvenue',
    'about': 'À propos',
    'contact': 'Contact',
    'projects': 'Projets',
    'experience': 'Expérience',
    'portfolio': 'Portfolio',
    'hello': 'Bonjour, je m\'appelle',
    'i-build': 'Je construis des choses pour le web',
    'view-projects': 'Voir les projets',
    'contact-me': 'Contactez-moi'
  },
  de: {
    'welcome': 'Willkommen',
    'about': 'Über mich',
    'contact': 'Kontakt',
    'projects': 'Projekte',
    'experience': 'Erfahrung',
    'portfolio': 'Portfolio',
    'hello': 'Hallo, mein Name ist',
    'i-build': 'Ich entwickle Dinge für das Web',
    'view-projects': 'Projekte ansehen',
    'contact-me': 'Kontaktieren Sie mich'
  },
  hi: {
    'welcome': 'स्वागत है',
    'about': 'परिचय',
    'contact': 'संपर्क',
    'projects': 'परियोजनाएं',
    'experience': 'अनुभव',
    'portfolio': 'पोर्टफोलियो',
    'hello': 'नमस्ते, मेरा नाम है',
    'i-build': 'मैं वेब के लिए चीजें बनाता हूं',
    'view-projects': 'परियोजनाएं देखें',
    'contact-me': 'मुझसे संपर्क करें'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const savedLanguage = localStorage.getItem('portfolio-language');
      if (savedLanguage) {
        const parsed = JSON.parse(savedLanguage);
        // Validate that it's a valid language object
        if (parsed && parsed.code && parsed.name && parsed.flag) {
          // Check if it exists in our languages array
          const foundLanguage = languages.find(lang => lang.code === parsed.code);
          if (foundLanguage) {
            console.log("Restored language from localStorage:", foundLanguage);
            return foundLanguage;
          }
        }
      }
      // If no valid language in localStorage, check navigator language
      const browserLang = navigator.language.split('-')[0];
      const matchedLang = languages.find(lang => lang.code === browserLang);
      if (matchedLang) {
        console.log("Using browser language:", matchedLang);
        return matchedLang;
      }
      
      return languages[0]; // Default to English
    } catch (error) {
      console.error("Error loading language preference:", error);
      return languages[0]; // Default to English on error
    }
  });

  const setLanguage = (newLanguage: Language) => {
    console.log("Setting language to:", newLanguage);
    setLanguageState(newLanguage);
    localStorage.setItem('portfolio-language', JSON.stringify(newLanguage));
    document.documentElement.lang = newLanguage.code;
  };

  const translate = (key: string): string => {
    const translation = translations[language.code]?.[key];
    return translation || key;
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
