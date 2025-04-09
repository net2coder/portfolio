
import React, { ReactNode } from 'react';
import Header from './Header';
import SocialSidebar from './SocialSidebar';
import Footer from './Footer';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
  fullWidth?: boolean;
  withoutPadding?: boolean;
  withoutSocialSidebar?: boolean;
  className?: string;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  fullWidth = false,
  withoutPadding = false,
  withoutSocialSidebar = false,
  className 
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {!withoutSocialSidebar && <SocialSidebar />}
      
      <main 
        className={cn(
          "flex-grow",
          !fullWidth && "container mx-auto",
          !withoutPadding && "px-4 md:px-8",
          className
        )}
      >
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

export default Layout;
