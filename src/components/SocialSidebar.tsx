
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Twitter, Instagram, Codepen } from 'lucide-react';

const SocialSidebar = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const socialLinks = [
    { icon: Github, url: 'https://github.com/net2coder', label: 'GitHub' },
    { icon: Linkedin, url: 'https://linkedin.com/in/net2coder', label: 'LinkedIn' },
    { icon: Twitter, url: 'https://twitter.com/net2coder', label: 'Twitter' },
    { icon: Instagram, url: 'https://instagram.com/alok___kushwaha', label: 'Instagram' },
    { icon: Codepen, url: 'https://codepen.io/net2coder', label: 'CodePen' }
  ];

  const rightSideEmail = "hello@net2coder.dev";

  return (
    <>
      {/* Left social icons */}
      <div 
        className={`hidden md:flex fixed bottom-0 left-10 flex-col items-center transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-4'}`}
      >
        <div className="flex flex-col gap-6 mb-6">
          {socialLinks.map((social, index) => (
            <a 
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
        <div className="w-px h-24 bg-portfolio-slate"></div>
      </div>

      {/* Right email */}
      <div 
        className={`hidden md:flex fixed bottom-0 right-10 flex-col items-center transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-4'}`}
      >
        <a 
          href={`mailto:${rightSideEmail}`}
          className="font-mono text-portfolio-slate hover:text-portfolio-primary vertical-text tracking-widest transform rotate-90 origin-bottom-right mb-32"
        >
          {rightSideEmail}
        </a>
        <div className="w-px h-24 bg-portfolio-slate"></div>
      </div>
    </>
  );
};

export default SocialSidebar;

/* Add this to your global CSS file or keep it here if needed */
const globalStyles = `
.vertical-text {
  writing-mode: vertical-rl;
}
`;
