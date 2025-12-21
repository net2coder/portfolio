
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';

const ThemeToggle: React.FC = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Avoid hydration mismatch
  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="text-portfolio-slate hover:text-portfolio-primary hover:bg-transparent"
        aria-label="Toggle theme"
      >
        <Moon size={20} />
      </Button>
    );
  }
  
  const isDark = resolvedTheme === 'dark';
  
  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };
  
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="text-portfolio-slate hover:text-portfolio-primary hover:bg-transparent"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <Sun size={20} className="transition-all duration-300 hover:rotate-45" />
      ) : (
        <Moon size={20} className="transition-all duration-300" />
      )}
    </Button>
  );
};

export default ThemeToggle;