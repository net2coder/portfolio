
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Twitter, Instagram, Code, Youtube, Facebook, Globe, LucideIcon } from 'lucide-react';
import { getSocialLinks, getSidebarContent, SocialLink, SidebarContent } from '@/services/sidebarService';

const iconMap: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  codepen: Code,
  youtube: Youtube,
  facebook: Facebook,
  website: Globe,
};

const SocialSidebar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [sidebarContent, setSidebarContent] = useState<SidebarContent[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      const [links, content] = await Promise.all([
        getSocialLinks(),
        getSidebarContent()
      ]);
      setSocialLinks(links);
      setSidebarContent(content);
    };
    loadData();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        setIsFooterVisible(footerRect.top < windowHeight - 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const emailContent = sidebarContent.find(c => c.type === 'email');

  return (
    <>
      <div 
        className={`hidden md:flex fixed bottom-0 left-10 flex-col items-center transition-all duration-500 ${
          isVisible && !isFooterVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{ zIndex: 40 }}
      >
        <div className="flex flex-col gap-6 mb-6">
          {socialLinks.map((social, index) => {
            const IconComponent = iconMap[social.icon.toLowerCase()] || Globe;
            return (
              <a 
                key={social.id || index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label={social.name}
              >
                <IconComponent size={20} />
              </a>
            );
          })}
        </div>
        <div className="w-px h-24 bg-portfolio-slate invisible"></div>
      </div>

      <div 
        className={`hidden md:flex fixed bottom-0 right-10 flex-col items-center transition-all duration-500 ${
          isVisible && !isFooterVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{ zIndex: 40 }}
      >
        {emailContent && (
          <a 
            href={`mailto:${emailContent.value}`}
            className="font-mono text-portfolio-slate hover:text-portfolio-primary vertical-text tracking-widest transform rotate-90 origin-bottom-right mb-6"
          >
            {emailContent.value}
          </a>
        )}
        <div className="w-px h-24 bg-portfolio-slate mt-6 invisible"></div>
      </div>
    </>
  );
};

export default SocialSidebar;
