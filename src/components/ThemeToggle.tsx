
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sun, Moon } from 'lucide-react';

type Theme = 'light' | 'dark';

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  
  useEffect(() => {
    // Check if user has previously set theme
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      setTheme(savedTheme as Theme);
    } else {
      // Check for system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }, []);
  
  useEffect(() => {
    // Update document with selected theme
    const htmlElement = document.documentElement;
    
    if (theme === 'light') {
      htmlElement.classList.remove('dark');
      htmlElement.classList.add('light');
      htmlElement.classList.remove('dark-theme');
      htmlElement.classList.add('light-theme');
    } else {
      htmlElement.classList.add('dark');
      htmlElement.classList.remove('light');
      htmlElement.classList.add('dark-theme');
      htmlElement.classList.remove('light-theme');
    }
    
    // Store preference
    localStorage.setItem('portfolio-theme', theme);
    
    // Debug log
    console.log(`Theme set to: ${theme}`);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };
  
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="text-portfolio-slate hover:text-portfolio-primary hover:bg-transparent"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun size={20} className="transition-all duration-300 hover:rotate-45" />
      ) : (
        <Moon size={20} className="transition-all duration-300" />
      )}
    </Button>
  );
};

export default ThemeToggle;
