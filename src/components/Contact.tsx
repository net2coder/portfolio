
import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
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

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 md:px-16 lg:px-24 pt-32 flex items-center">
      <div 
        className={cn(
          "max-w-2xl mx-auto opacity-0 transform translate-y-8 transition-all duration-500",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        <p className="font-mono text-portfolio-primary mb-4">04. What's Next?</p>
        <h2 className="text-3xl md:text-4xl font-bold text-portfolio-white mb-6">Get In Touch</h2>
        
        <p className="text-lg text-portfolio-slate mb-10">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
          I'll do my best to get back to you!
        </p>
        
        <Button 
          className="bg-transparent hover:bg-transparent text-portfolio-primary border border-portfolio-primary hover:shadow-[4px_4px_0px_0px_rgba(100,255,218,0.15)] transition duration-200 rounded px-8 py-4 text-base font-mono"
          asChild
        >
          <a href="mailto:hello@net2coder.dev">Say Hello</a>
        </Button>
      </div>
    </section>
  );
};

export default Contact;
