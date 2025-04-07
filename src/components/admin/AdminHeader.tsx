
import { useState, useEffect } from 'react';
import { Bell, Search, Moon, Sun, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAdmin } from '@/contexts/AdminContext';
import { useSidebar } from '@/components/ui/sidebar';
import { motion } from 'framer-motion';

const AdminHeader = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [notifications, setNotifications] = useState<{ id: number, title: string, time: string }[]>([
    { id: 1, title: 'New message received', time: '2 min ago' },
    { id: 2, title: 'Settings updated', time: '1 hour ago' },
    { id: 3, title: 'Project created successfully', time: '2 hours ago' },
  ]);
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const { username } = useAdmin();
  const { open, setOpen } = useSidebar();
  
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark');
  };
  
  const toggleSearch = () => {
    setIsSearching(!isSearching);
    if (isSearching) {
      setSearch('');
    }
  };

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-md z-10">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="relative w-full">
            <motion.div
              initial={false}
              animate={{
                width: isSearching ? '16rem' : '2rem',
              }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="ghost"
                size="icon"
                className={`absolute left-0 top-0 h-9 w-9 p-0 ${isSearching ? 'text-muted-foreground hover:text-foreground' : ''}`}
                onClick={toggleSearch}
              >
                <Search className="h-4 w-4" />
              </Button>
              
              <Input
                className={`w-full py-2 pl-9 pr-4 h-9 transition-all duration-200 ${
                  isSearching ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </motion.div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                {notifications.length > 0 && (
                  <Badge
                    className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]"
                    variant="destructive"
                  >
                    {notifications.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[280px]">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="flex flex-col items-start py-2 cursor-pointer">
                  <div className="font-medium text-sm">{notification.title}</div>
                  <div className="text-xs text-muted-foreground">{notification.time}</div>
                </DropdownMenuItem>
              ))}
              {notifications.length === 0 && (
                <div className="text-sm text-center py-4 text-muted-foreground">
                  No notifications
                </div>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="justify-center font-medium text-primary">
                View all
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </Button>
          
          <div className="hidden lg:flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
              {username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="text-sm font-medium mr-2">{username || 'Admin'}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
