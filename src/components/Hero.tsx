
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-20 pb-10">
      <div className="max-w-4xl">
        <p 
          className={cn(
            "font-mono text-portfolio-primary mb-5 opacity-0 transform translate-y-4 transition-all duration-300", 
            isVisible && "opacity-100 translate-y-0"
          )}
          style={{ transitionDelay: '100ms' }}
        >
          Hi, my name is
        </p>
        
        <h1 
          className={cn(
            "text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-portfolio-white mb-2 md:mb-4 opacity-0 transform translate-y-4 transition-all duration-300", 
            isVisible && "opacity-100 translate-y-0"
          )}
          style={{ transitionDelay: '200ms' }}
        >
          Alok Kumar.
        </h1>
        
        <h2 
          className={cn(
            "text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-portfolio-slate mb-6 opacity-0 transform translate-y-4 transition-all duration-300", 
            isVisible && "opacity-100 translate-y-0"
          )}
          style={{ transitionDelay: '300ms' }}
        >
          I build things for the web.
        </h2>
        
        <p 
          className={cn(
            "text-lg md:text-xl text-portfolio-slate max-w-xl mb-10 opacity-0 transform translate-y-4 transition-all duration-300", 
            isVisible && "opacity-100 translate-y-0"
          )}
          style={{ transitionDelay: '400ms' }}
        >
          I'm a software engineer specializing in building exceptional digital experiences. 
          Currently, I'm focused on building accessible, human-centered products.
        </p>
        
        <Button 
          className={cn(
            "bg-transparent hover:bg-transparent text-portfolio-primary border border-portfolio-primary hover:shadow-[4px_4px_0px_0px_rgba(100,255,218,0.15)] transition duration-200 rounded px-7 py-5 text-base md:text-lg font-mono opacity-0 transform translate-y-4 transition-all duration-300", 
            isVisible && "opacity-100 translate-y-0"
          )}
          style={{ transitionDelay: '500ms' }}
          asChild
        >
          <Link to="/projects">Check out my work!</Link>
        </Button>
      </div>
    </section>
  );
};

export default Hero;
