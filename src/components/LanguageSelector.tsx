
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
];

const LanguageSelector: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  
  const toggleDropdown = () => setIsOpen(!isOpen);
  
  const selectLanguage = (language: Language) => {
    setSelectedLanguage(language);
    setIsOpen(false);
    
    // In a real application, you would handle language change here
    // For now, we'll just log the selected language
    console.log(`Language changed to: ${language.name} (${language.code})`);
  };
  
  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleDropdown}
        className="flex items-center gap-2 text-portfolio-slate hover:text-portfolio-primary hover:bg-transparent"
        aria-label="Select language"
      >
        <Globe size={20} />
      </Button>
      
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          <div className="absolute right-0 mt-2 w-48 py-1 bg-portfolio-backgroundLight rounded-md shadow-lg z-20 border border-portfolio-background">
            <div className="px-3 py-2 border-b border-portfolio-background">
              <p className="text-xs font-mono text-portfolio-primary">Select Language</p>
            </div>
            
            {languages.map((language) => (
              <button
                key={language.code}
                className={cn(
                  "flex items-center w-full px-3 py-2 text-sm hover:bg-portfolio-background/50",
                  language.code === selectedLanguage.code
                    ? "text-portfolio-primary"
                    : "text-portfolio-slate"
                )}
                onClick={() => selectLanguage(language)}
              >
                <span className="mr-2">{language.flag}</span>
                {language.name}
                {language.code === selectedLanguage.code && (
                  <span className="ml-auto text-portfolio-primary">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;
