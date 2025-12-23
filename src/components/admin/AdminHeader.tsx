import { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  Settings, 
  LogOut, 
  ExternalLink,
  Moon,
  Sun,
  X,
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Link, useLocation } from 'react-router-dom';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAdmin } from '@/contexts/AdminContext';
import { Badge } from '@/components/ui/badge';
import { getContactMessages } from '@/services/contentService';
import { motion, AnimatePresence } from 'framer-motion';

const routeTitles: Record<string, string> = {
  '/admin': 'Projects',
  '/admin/create': 'Create Project',
  '/admin/content': 'Content Manager',
  '/admin/messages': 'Messages',
  '/admin/settings': 'Settings',
};

const AdminHeader = () => {
  const { user, logout } = useAdmin();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  const getPageTitle = () => {
    if (location.pathname.startsWith('/admin/edit')) return 'Edit Project';
    return routeTitles[location.pathname] || 'Dashboard';
  };

  useEffect(() => {
    const fetchUnreadMessages = async () => {
      try {
        const messages = await getContactMessages();
        const unread = messages.filter(m => !m.is_read).length;
        setUnreadCount(unread);
      } catch (error) {
        console.error('Failed to fetch messages:', error);
      }
    };
    fetchUnreadMessages();
  }, [location.pathname]);
  
  return (
    <header 
      className="sticky top-0 z-40 backdrop-blur-md relative overflow-hidden"
      style={{ 
        background: 'hsl(217 45% 12% / 0.95)', 
        borderBottom: '1px solid hsl(217 30% 18%)' 
      }}
    >
      <div 
        className="absolute inset-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse 50% 100% at 50% -20%, hsl(166 100% 70% / 0.1), transparent)' }}
      />
      <div className="flex h-16 items-center gap-4 px-4 md:px-6 relative">
        <SidebarTrigger className="md:hidden transition-colors" style={{ color: 'hsl(217 15% 55%)' }} />
        
        <div className="flex-1">
          <motion.h1 
            key={location.pathname}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-lg md:text-xl font-bold tracking-tight"
            style={{ color: 'hsl(210 40% 95%)' }}
          >
            {getPageTitle()}
          </motion.h1>
        </div>
        
        <div className="flex items-center gap-2">
          {/* View Site Button */}
          <Link to="/" target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 rounded-md transition-all duration-200"
              style={{ 
                background: 'transparent',
                borderColor: 'hsl(217 30% 25%)',
                color: 'hsl(210 40% 85%)',
              }}
            >
              <span className="text-sm font-medium">View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </Link>
          
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="h-10 w-10 rounded-md transition-all duration-200"
            style={{ color: 'hsl(217 15% 55%)' }}
          >
            <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0" style={{ color: 'hsl(38 92% 50%)' }} />
            <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100" style={{ color: 'hsl(262 83% 58%)' }} />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          {/* Notifications */}
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon"
              className="h-10 w-10 rounded-md transition-all duration-200 relative"
              style={{ color: 'hsl(217 15% 55%)' }}
              onClick={() => setShowNotification(!showNotification)}
            >
              <Bell className="h-[18px] w-[18px]" />
              <AnimatePresence>
                {unreadCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5"
                  >
                    <Badge 
                      className="h-5 min-w-5 p-0 flex items-center justify-center text-[10px] font-bold border-0"
                      style={{ 
                        background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                        color: 'hsl(217 45% 10%)',
                        boxShadow: '0 2px 8px hsl(166 100% 70% / 0.4)'
                      }}
                    >
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </Badge>
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>

            <AnimatePresence>
              {showNotification && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 w-80 rounded-lg shadow-xl z-50 overflow-hidden"
                  style={{ 
                    background: 'hsl(217 45% 13%)',
                    border: '1px solid hsl(217 30% 20%)',
                    boxShadow: '0 10px 40px hsl(0 0% 0% / 0.5)'
                  }}
                >
                  <div 
                    className="flex items-center justify-between p-4"
                    style={{ background: 'hsl(217 45% 10%)', borderBottom: '1px solid hsl(217 30% 18%)' }}
                  >
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4" style={{ color: 'hsl(166 100% 70%)' }} />
                      <span className="font-semibold text-sm" style={{ color: 'hsl(210 40% 95%)' }}>Notifications</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-7 w-7 rounded-md"
                      style={{ color: 'hsl(217 15% 55%)' }}
                      onClick={() => setShowNotification(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="p-3">
                    {unreadCount > 0 ? (
                      <Link 
                        to="/admin/messages" 
                        className="flex items-center gap-3 p-3 rounded-md transition-colors group"
                        style={{ background: 'transparent' }}
                        onClick={() => setShowNotification(false)}
                      >
                        <div 
                          className="h-10 w-10 rounded-md flex items-center justify-center"
                          style={{ background: 'hsl(166 100% 70% / 0.1)' }}
                        >
                          <MessageSquare className="h-5 w-5" style={{ color: 'hsl(166 100% 70%)' }} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm" style={{ color: 'hsl(210 40% 95%)' }}>New Messages</p>
                          <p className="text-xs mt-0.5" style={{ color: 'hsl(217 15% 55%)' }}>
                            You have {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 transition-colors" style={{ color: 'hsl(217 15% 55%)' }} />
                      </Link>
                    ) : (
                      <div className="flex flex-col items-center py-6 text-center">
                        <div 
                          className="h-12 w-12 rounded-full flex items-center justify-center mb-3"
                          style={{ background: 'hsl(217 45% 18%)' }}
                        >
                          <Bell className="h-5 w-5" style={{ color: 'hsl(217 15% 45%)' }} />
                        </div>
                        <p className="font-medium text-sm" style={{ color: 'hsl(217 15% 55%)' }}>All caught up!</p>
                        <p className="text-xs mt-1" style={{ color: 'hsl(217 15% 40%)' }}>No new notifications</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-md transition-all duration-200">
                <Avatar className="h-8 w-8" style={{ boxShadow: '0 0 0 2px hsl(166 100% 70% / 0.3)' }}>
                  <AvatarImage src="" alt="User" />
                  <AvatarFallback 
                    className="text-sm font-bold"
                    style={{ 
                      background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                      color: 'hsl(217 45% 10%)'
                    }}
                  >
                    {user?.email?.charAt(0).toUpperCase() || 'A'}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="w-60 rounded-lg p-1"
              style={{ 
                background: 'hsl(217 45% 13%)',
                border: '1px solid hsl(217 30% 20%)',
                boxShadow: '0 10px 40px hsl(0 0% 0% / 0.5)'
              }}
            >
              <DropdownMenuLabel className="font-normal p-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback 
                      className="font-bold"
                      style={{ 
                        background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                        color: 'hsl(217 45% 10%)'
                      }}
                    >
                      {user?.email?.charAt(0).toUpperCase() || 'A'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="font-semibold text-sm" style={{ color: 'hsl(210 40% 95%)' }}>Admin</p>
                    <p className="text-xs truncate max-w-[140px]" style={{ color: 'hsl(217 15% 55%)' }}>
                      {user?.email || 'admin@example.com'}
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator style={{ background: 'hsl(217 30% 20%)' }} />
              <DropdownMenuItem asChild>
                <Link 
                  to="/admin/settings" 
                  className="flex items-center gap-3 cursor-pointer rounded-md p-2.5 m-1 transition-colors"
                  style={{ color: 'hsl(210 40% 85%)' }}
                >
                  <Settings className="h-4 w-4" style={{ color: 'hsl(217 15% 55%)' }} /> 
                  <span className="font-medium">Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link 
                  to="/" 
                  target="_blank" 
                  className="flex items-center gap-3 cursor-pointer rounded-md p-2.5 m-1 md:hidden transition-colors"
                  style={{ color: 'hsl(210 40% 85%)' }}
                >
                  <ExternalLink className="h-4 w-4" style={{ color: 'hsl(217 15% 55%)' }} /> 
                  <span className="font-medium">View Site</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator style={{ background: 'hsl(217 30% 20%)' }} />
              <DropdownMenuItem 
                onClick={logout}
                className="flex items-center gap-3 cursor-pointer rounded-md p-2.5 m-1 transition-colors"
                style={{ color: 'hsl(0 84% 60%)' }}
              >
                <LogOut className="h-4 w-4" /> 
                <span className="font-medium">Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;