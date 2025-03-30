
import React from 'react';
import { Github, Linkedin, Twitter, Instagram, Codepen } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Github, url: 'https://github.com/net2coder', label: 'GitHub' },
    { icon: Linkedin, url: 'https://linkedin.com/in/net2coder', label: 'LinkedIn' },
    { icon: Twitter, url: 'https://twitter.com/net2coder', label: 'Twitter' },
    { icon: Instagram, url: 'https://instagram.com/alok___kushwaha', label: 'Instagram' },
    { icon: Codepen, url: 'https://codepen.io/net2coder', label: 'CodePen' }
  ];

  return (
    <footer className="py-10 px-6 flex flex-col items-center">
      {/* Social Links */}
      <div className="flex md:hidden space-x-6 mb-6">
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
      
      <div className="text-center">
        <a
          href="https://github.com/net2coder"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm text-portfolio-slate hover:text-portfolio-primary"
        >
          Designed & Built by Alok Kumar
        </a>
      </div>
    </footer>
  );
};

export default Footer;
