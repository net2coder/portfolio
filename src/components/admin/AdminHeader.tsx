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
    <header className="sticky top-0 z-40 border-b border-border/50 bg-card/95 backdrop-blur-md relative overflow-hidden">
      <div className="admin-header-glow" />
      <div className="flex h-16 items-center gap-4 px-4 md:px-6 relative">
        <SidebarTrigger className="md:hidden text-muted-foreground hover:text-foreground transition-colors" />
        
        <div className="flex-1">
          <motion.h1 
            key={location.pathname}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-lg md:text-xl font-bold text-foreground tracking-tight"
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
              className="gap-2 rounded-xl border-border/60 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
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
            className="h-10 w-10 rounded-xl hover:bg-accent transition-all duration-200"
          >
            <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0 text-amber-500" />
            <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100 text-indigo-400" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          {/* Notifications */}
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon"
              className="h-10 w-10 rounded-xl hover:bg-accent transition-all duration-200 relative"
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
                      className="h-5 min-w-5 p-0 flex items-center justify-center text-[10px] font-bold admin-gradient-bg border-0 shadow-md shadow-primary/30"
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
                  className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-border/50 bg-card shadow-xl shadow-black/10 z-50 overflow-hidden"
                >
                  <div className="flex items-center justify-between p-4 border-b border-border/50 bg-muted/30">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-sm">Notifications</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-7 w-7 rounded-lg hover:bg-accent"
                      onClick={() => setShowNotification(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="p-3">
                    {unreadCount > 0 ? (
                      <Link 
                        to="/admin/messages" 
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent transition-colors group"
                        onClick={() => setShowNotification(false)}
                      >
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <MessageSquare className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">New Messages</p>
                          <p className="text-muted-foreground text-xs mt-0.5">
                            You have {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                      </Link>
                    ) : (
                      <div className="flex flex-col items-center py-6 text-center">
                        <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-3">
                          <Bell className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground text-sm font-medium">All caught up!</p>
                        <p className="text-muted-foreground/70 text-xs mt-1">No new notifications</p>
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
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-accent transition-all duration-200">
                <Avatar className="h-8 w-8 ring-2 ring-primary/20 ring-offset-2 ring-offset-background">
                  <AvatarImage src="" alt="User" />
                  <AvatarFallback className="admin-gradient-bg text-primary-foreground text-sm font-bold">
                    {user?.email?.charAt(0).toUpperCase() || 'A'}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60 rounded-xl border-border/50 shadow-xl shadow-black/10 p-1">
              <DropdownMenuLabel className="font-normal p-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="admin-gradient-bg text-primary-foreground font-bold">
                      {user?.email?.charAt(0).toUpperCase() || 'A'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="font-semibold text-sm">Admin</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[140px]">
                      {user?.email || 'admin@example.com'}
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem asChild>
                <Link to="/admin/settings" className="flex items-center gap-3 cursor-pointer rounded-lg p-2.5 m-1 transition-colors">
                  <Settings className="h-4 w-4 text-muted-foreground" /> 
                  <span className="font-medium">Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/" target="_blank" className="flex items-center gap-3 cursor-pointer rounded-lg p-2.5 m-1 md:hidden transition-colors">
                  <ExternalLink className="h-4 w-4 text-muted-foreground" /> 
                  <span className="font-medium">View Site</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem 
                onClick={logout}
                className="flex items-center gap-3 text-destructive cursor-pointer focus:text-destructive rounded-lg p-2.5 m-1 transition-colors"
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