
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-20 pb-10">
      <div className="max-w-6xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between">
        <div className="max-w-4xl lg:max-w-xl lg:mr-10">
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
        
        <div 
          className={cn(
            "mt-12 lg:mt-0 relative max-w-xs w-full opacity-0 transform translate-y-4 transition-all duration-500", 
            isVisible && "opacity-100 translate-y-0"
          )}
          style={{ transitionDelay: '600ms' }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div 
            className={cn(
              "blob-shape relative w-full transition-all duration-500",
              isHovered && "scale-105"
            )}
          >
            <div 
              className={cn(
                "aspect-square overflow-hidden rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] bg-portfolio-backgroundLight border-2 border-portfolio-primary/20 shadow-xl shadow-portfolio-primary/10 transition-all duration-500",
                isHovered && "border-portfolio-primary/40 shadow-portfolio-primary/20"
              )}
              style={{
                animation: isVisible ? "blobAnimation 8s infinite alternate" : "none"
              }}
            >
              <AspectRatio ratio={1}>
                <Avatar className="w-full h-full rounded-none">
                  <AvatarImage 
                    src="https://github.com/net2coder.png" 
                    alt="Alok Kumar" 
                    className={cn(
                      "object-cover w-full h-full transition-all duration-500",
                      isHovered && "scale-105"
                    )}
                  />
                  <AvatarFallback className="w-full h-full bg-portfolio-backgroundLight text-portfolio-primary text-4xl">
                    AK
                  </AvatarFallback>
                </Avatar>
              </AspectRatio>
            </div>
            <div 
              className={cn(
                "absolute inset-0 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] border-2 border-portfolio-primary/30 -z-10 transition-all duration-500",
                isHovered ? "translate-x-5 translate-y-5 opacity-60" : "translate-x-4 translate-y-4 opacity-50"
              )}
              style={{
                animation: isVisible ? "blobShadowAnimation 6s infinite alternate" : "none"
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
