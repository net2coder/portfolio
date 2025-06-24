
import React from 'react';
import { Github, Linkedin, Twitter, Instagram, Codepen, Heart } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Github, url: 'https://github.com/net2coder', label: 'GitHub' },
    { icon: Linkedin, url: 'https://linkedin.com/in/net2coder', label: 'LinkedIn' },
    { icon: Twitter, url: 'https://twitter.com/net2coder', label: 'Twitter' },
    { icon: Instagram, url: 'https://instagram.com/alok___kushwaha', label: 'Instagram' },
    { icon: Codepen, url: 'https://codepen.io/net2coder', label: 'CodePen' }
  ];

  return (
    <footer className="bg-gradient-to-r from-portfolio-background via-portfolio-backgroundLight to-portfolio-background border-t border-portfolio-backgroundLight">
      <div className="container mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-portfolio-white">Alok Kumar</h3>
            <p className="text-portfolio-slate text-sm leading-relaxed">
              Full-stack developer passionate about creating exceptional digital experiences 
              with modern technologies and clean, efficient code.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-portfolio-white">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <a href="/about" className="text-portfolio-slate hover:text-portfolio-primary transition-colors text-sm">
                About
              </a>
              <a href="/experience" className="text-portfolio-slate hover:text-portfolio-primary transition-colors text-sm">
                Experience
              </a>
              <a href="/projects" className="text-portfolio-slate hover:text-portfolio-primary transition-colors text-sm">
                Projects
              </a>
              <a href="/contact" className="text-portfolio-slate hover:text-portfolio-primary transition-colors text-sm">
                Contact
              </a>
            </nav>
          </div>

          {/* Connect Section */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-portfolio-white">Let's Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon p-2 rounded-lg bg-portfolio-backgroundLight hover:bg-portfolio-primary/10 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
            <p className="text-portfolio-slate text-sm">
              Always open to interesting conversations and collaboration opportunities.
            </p>
          </div>
        </div>

        {/* Mobile Social Links (existing functionality) */}
        <div className="flex md:hidden justify-center space-x-6 mb-8">
          {socialLinks.map((social, index) => (
            <a 
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon p-2 rounded-lg bg-portfolio-backgroundLight hover:bg-portfolio-primary/10 transition-all duration-200"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-portfolio-backgroundLight pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <a
                href="https://github.com/net2coder"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-portfolio-slate hover:text-portfolio-primary transition-colors flex items-center justify-center md:justify-start gap-2"
              >
                <span>Designed & Built with</span>
                <Heart size={14} className="text-red-400 animate-pulse" />
                <span>by Alok Kumar</span>
              </a>
            </div>
            
            <div className="text-center md:text-right">
              <p className="font-mono text-xs text-portfolio-slate">
                © {new Date().getFullYear()} All rights reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
