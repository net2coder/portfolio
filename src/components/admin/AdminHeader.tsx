import { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  ExternalLink,
  Moon,
  Sun,
  X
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

  // Get page title based on current route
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
    <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="flex h-14 md:h-16 items-center gap-4 px-4 md:px-6">
        <SidebarTrigger className="md:hidden" />
        
        <div className="flex-1">
          <h1 className="text-lg md:text-xl font-semibold text-foreground">
            {getPageTitle()}
          </h1>
        </div>
        
        <div className="flex items-center gap-2 md:gap-3">
          {/* View Site - Hidden on mobile */}
          <Link to="/" target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <Button variant="outline" size="sm" className="gap-2">
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </Link>
          
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="h-9 w-9"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          {/* Notifications */}
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon"
              className="h-9 w-9 relative"
              onClick={() => setShowNotification(!showNotification)}
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px]"
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </Badge>
              )}
            </Button>

            {showNotification && (
              <div className="absolute right-0 top-full mt-2 w-72 md:w-80 rounded-lg border border-border bg-card shadow-lg z-50 animate-scale-in">
                <div className="flex items-center justify-between p-3 border-b border-border">
                  <span className="font-medium text-sm">Notifications</span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6"
                    onClick={() => setShowNotification(false)}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
                <div className="p-3">
                  {unreadCount > 0 ? (
                    <Link 
                      to="/admin/messages" 
                      className="block p-2 rounded-md hover:bg-accent text-sm"
                      onClick={() => setShowNotification(false)}
                    >
                      <p className="font-medium">New Messages</p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        You have {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
                      </p>
                    </Link>
                  ) : (
                    <p className="text-center text-muted-foreground text-sm py-4">
                      No new notifications
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="" alt="User" />
                  <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                    {user?.email?.charAt(0).toUpperCase() || 'A'}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Admin</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {user?.email || 'admin@example.com'}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/admin/settings" className="flex items-center gap-2 cursor-pointer">
                  <Settings className="h-4 w-4" /> Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/" target="_blank" className="flex items-center gap-2 cursor-pointer md:hidden">
                  <ExternalLink className="h-4 w-4" /> View Site
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={logout}
                className="flex items-center gap-2 text-destructive cursor-pointer focus:text-destructive"
              >
                <LogOut className="h-4 w-4" /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;