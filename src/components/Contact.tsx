import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import ContactForm from './ContactForm';
import { getSiteContent, ContactContent } from '@/services/contentService';

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [content, setContent] = useState<ContactContent | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      const data = await getSiteContent<ContactContent>('contact');
      if (data) setContent(data);
    };
    loadContent();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const defaultContent: ContactContent = {
    title: 'Get In Touch',
    subtitle: "04. What's Next?",
    description: "I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
    email: 'hello@net2coder.dev',
    location: 'New Delhi, India',
    availability: 'Open to freelance and full-time opportunities'
  };

  const c = content || defaultContent;

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32 flex items-center">
      <div 
        className={cn(
          "max-w-4xl mx-auto w-full opacity-0 transform translate-y-8 transition-all duration-500",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        <div className="text-center mb-12">
          <p className="font-mono text-portfolio-primary mb-4">{c.subtitle}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-portfolio-white mb-6">{c.title}</h2>
          
          <p className="text-lg text-portfolio-slate max-w-2xl mx-auto mb-10">
            {c.description}
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/2">
            <ContactForm />
          </div>
          
          <div className="md:w-1/2 flex flex-col justify-center">
            <div className="bg-portfolio-backgroundLight p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-portfolio-white mb-4">Contact Information</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-portfolio-primary text-sm">Email</p>
                  <p className="text-portfolio-slate">{c.email}</p>
                </div>
                
                <div>
                  <p className="font-mono text-portfolio-primary text-sm">Location</p>
                  <p className="text-portfolio-slate">{c.location}</p>
                </div>
                
                <div>
                  <p className="font-mono text-portfolio-primary text-sm">Availability</p>
                  <p className="text-portfolio-slate">{c.availability}</p>
                </div>
              </div>
              
              <div className="mt-8">
                <Button 
                  className="bg-transparent hover:bg-transparent text-portfolio-primary border border-portfolio-primary hover:shadow-[4px_4px_0px_0px_rgba(100,255,218,0.15)] transition duration-200 rounded px-8 py-4 text-base font-mono w-full"
                  asChild
                >
                  <a href={`mailto:${c.email}`}>Email Me Directly</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;