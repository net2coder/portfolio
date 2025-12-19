
import { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  Search, 
  User, 
  Settings, 
  LogOut, 
  MessageSquare,
  Clock,
  X,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAdmin } from '@/contexts/AdminContext';

// Sample notifications
const notifications = [
  {
    id: 1,
    title: "New message received",
    description: "You have received a new contact message",
    time: "5m ago",
    read: false,
    type: "message"
  },
  {
    id: 2,
    title: "Project updated",
    description: "Portfolio project has been updated successfully",
    time: "1h ago",
    read: true,
    type: "update"
  },
  {
    id: 3,
    title: "Deployment successful",
    description: "Your site has been deployed successfully",
    time: "2h ago",
    read: false,
    type: "success"
  }
];

const AdminHeader = () => {
  const { user } = useAdmin();
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationCount, setNotificationCount] = useState(
    notifications.filter(n => !n.read).length
  );
  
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
  
  const getNotificationIcon = (type: string) => {
    switch(type) {
      case 'message':
        return <MessageSquare className="text-blue-500" size={16} />;
      case 'update':
        return <Clock className="text-amber-500" size={16} />;
      case 'success':
        return <CheckCircle2 className="text-green-500" size={16} />;
      default:
        return <Bell className="text-gray-500" size={16} />;
    }
  };

  // Animation variants
  const containerAnimation = {
    hidden: { opacity: 0, y: -20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3 }
    }
  };

  const notificationAnimation = {
    hidden: { opacity: 0, height: 0, marginBottom: 0 },
    visible: { 
      opacity: 1, 
      height: 'auto', 
      marginBottom: '0.5rem',
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 30
      }
    },
    exit: { 
      opacity: 0, 
      height: 0, 
      marginBottom: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  const dismissNotification = (id: number) => {
    // This would typically update some state or make an API call
    // For this example, we'll just update the count
    setNotificationCount(prev => Math.max(0, prev - 1));
  };
  
  return (
    <motion.header 
      className="border-b border-border/40 bg-background/50 backdrop-blur-sm shadow-sm"
      variants={containerAnimation}
      initial="hidden"
      animate="show"
    >
      <div className="flex h-16 items-center gap-4 px-4 md:px-6">
        <SidebarTrigger />
        
        <div className="hidden md:block">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg font-medium"
          >
            Admin Dashboard
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-muted-foreground flex items-center gap-2"
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{date} • {time}</span>
          </motion.p>
        </div>
        
        <div className="ml-auto flex items-center gap-3">
          <Link to="/" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="hidden md:flex gap-2 border-border/40 hover:bg-primary/10 hover:text-primary hover:border-primary/30">
              <span>View Site</span>
              <ExternalLink size={14} />
            </Button>
          </Link>
          
          <ThemeToggle />
          
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon" 
              aria-label="Notifications"
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Bell size={18} />
              {notificationCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                  {notificationCount}
                </span>
              )}
            </Button>
            
            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-lg border border-border/40 bg-card p-4 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium">Notifications</h5>
                    <Button variant="ghost" size="sm" className="text-xs h-6 px-2 hover:bg-primary/10 hover:text-primary">
                      Mark all as read
                    </Button>
                  </div>
                  
                  <div className="max-h-[280px] overflow-y-auto pr-1 -mr-1">
                    <AnimatePresence>
                      {notifications.map((notification) => (
                        <motion.div
                          key={notification.id}
                          variants={notificationAnimation}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className={`relative flex gap-3 items-start rounded-md mb-2 p-2 ${
                            notification.read ? 'bg-background' : 'bg-primary/5 border-l-2 border-primary'
                          }`}
                        >
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted/80">
                            {getNotificationIcon(notification.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm">{notification.title}</p>
                            <p className="text-muted-foreground text-xs">{notification.description}</p>
                            <p className="text-xs text-muted-foreground/70 mt-1 flex items-center gap-1">
                              <Clock size={12} />
                              {notification.time}
                            </p>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6 absolute top-1 right-1 opacity-50 hover:opacity-100"
                            onClick={() => dismissNotification(notification.id)}
                          >
                            <X size={14} />
                          </Button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    
                    {notifications.length === 0 && (
                      <div className="flex flex-col items-center justify-center py-6 text-center">
                        <Bell size={24} className="text-muted-foreground/50 mb-2" />
                        <p className="text-muted-foreground">No notifications yet</p>
                      </div>
                    )}
                  </div>
                  
                  {notifications.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-border/40 text-center">
                      <Button variant="ghost" size="sm" className="w-full text-xs h-7 hover:bg-primary/10 hover:text-primary">
                        View all notifications
                      </Button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary transition-colors">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" alt="User" />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {user?.email?.charAt(0).toUpperCase() || 'A'}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                <User size={16} /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                <Settings size={16} /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 text-red-500 cursor-pointer">
                <LogOut size={16} /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  );
};

export default AdminHeader;
