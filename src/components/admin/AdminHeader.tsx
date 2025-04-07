
import { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Search, Bell } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminHeader = () => {
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setDate(now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }));
      setTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit'
      }));
    };
    
    updateDateTime();
    const intervalId = setInterval(updateDateTime, 60000); // Update every minute
    
    return () => clearInterval(intervalId);
  }, []);
  
  return (
    <motion.header 
      className="border-b border-border bg-background/50 backdrop-blur-sm"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex h-16 items-center gap-4 px-4 md:px-6">
        <SidebarTrigger />
        
        <div className="hidden md:block">
          <h1 className="text-lg font-medium">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">{date} • {time}</p>
        </div>
        
        <div className="ml-auto flex items-center gap-2">
          <Link to="/" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="hidden md:flex gap-2">
              <span>View Site</span>
            </Button>
          </Link>
          
          <ThemeToggle />
          
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell size={18} />
          </Button>
        </div>
      </div>
    </motion.header>
  );
};

export default AdminHeader;
