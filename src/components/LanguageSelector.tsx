
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage, languages } from '@/contexts/LanguageContext';

const LanguageSelector: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  
  const toggleDropdown = () => setIsOpen(!isOpen);
  
  const selectLanguage = (selectedLang: typeof language) => {
    setLanguage(selectedLang);
    setIsOpen(false);
    
    // Log the selected language for debugging
    console.log(`Language changed to: ${selectedLang.name} (${selectedLang.code})`);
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
            
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={cn(
                  "flex items-center w-full px-3 py-2 text-sm hover:bg-portfolio-background/50",
                  lang.code === language.code
                    ? "text-portfolio-primary"
                    : "text-portfolio-slate"
                )}
                onClick={() => selectLanguage(lang)}
              >
                <span className="mr-2">{lang.flag}</span>
                {lang.name}
                {lang.code === language.code && (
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
