
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import ThemeToggle from './ThemeToggle';
import { getResumeInfo } from '@/services/sidebarService';

const navLinks = [
  { name: '01. About', href: '/about' },
  { name: '02. Experience', href: '/experience' },
  { name: '03. Projects', href: '/projects' },
  { name: '04. Contact', href: '/contact' }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const loadResumeUrl = async () => {
      const resumeInfo = await getResumeInfo();
      if (resumeInfo?.file_url) {
        setResumeUrl(resumeInfo.file_url);
      }
    };
    loadResumeUrl();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [location]);

  return (
    <header 
      className={cn('fixed top-0 w-full z-50 py-4 px-6 md:px-10 lg:px-12 transition-all duration-300',
        scrolled ? 'bg-portfolio-background/90 shadow-md nav-blur' : 'bg-transparent'
      )}
    >
      <div className="flex justify-between items-center">
        <Link 
          to="/" 
          className="text-portfolio-primary font-mono text-xl md:text-2xl hover:opacity-80 transition-opacity"
        >
          net2coder
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4">
          {navLinks.map((link, index) => (
            <Link 
              key={index}
              to={link.href} 
              className={cn(
                "nav-link font-mono text-sm",
                location.pathname === link.href && "text-portfolio-primary"
              )}
            >
              <span className="mr-1">{link.name.split('.')[0]}.</span>
              <span>{link.name.split('.')[1]}</span>
            </Link>
          ))}
          
          <div className="flex items-center ml-4 space-x-2">
            <ThemeToggle />
            {resumeUrl && (
              <Button
                className="bg-transparent hover:bg-transparent text-portfolio-primary border border-portfolio-primary hover:shadow-[4px_4px_0px_0px_rgba(100,255,218,0.15)] transition duration-200 rounded px-4 py-2 text-sm ml-4"
                asChild
              >
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
              </Button>
            )}
          </div>
        </nav>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex items-center">
          <ThemeToggle />
          <button 
            className="ml-4 text-portfolio-primary" 
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div 
        className={cn(
          "md:hidden fixed top-0 right-0 bottom-0 bg-portfolio-backgroundLight w-3/4 z-50 flex flex-col px-6 pt-24 transform transition-transform duration-300",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col space-y-6 items-center">
          {navLinks.map((link, index) => (
            <Link 
              key={index}
              to={link.href} 
              className={cn(
                "nav-link font-mono text-lg",
                location.pathname === link.href && "text-portfolio-primary"
              )}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-portfolio-primary">{link.name.split('.')[0]}.</span>
              <span className="ml-1">{link.name.split('.')[1]}</span>
            </Link>
          ))}
          
          {resumeUrl && (
            <Button
              className="mt-4 bg-transparent hover:bg-transparent text-portfolio-primary border border-portfolio-primary rounded px-6 py-3 text-base w-full"
              asChild
            >
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
            </Button>
          )}
        </nav>
      </div>
      
      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;