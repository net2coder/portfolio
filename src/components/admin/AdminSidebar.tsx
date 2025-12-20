import { NavLink, useLocation } from 'react-router-dom';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter,
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  useSidebar
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Settings, 
  LogOut,
  FileText,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAdmin } from '@/contexts/AdminContext';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { title: 'Projects', url: '/admin', icon: LayoutDashboard, end: true },
  { title: 'Add Project', url: '/admin/create', icon: PlusCircle },
  { title: 'Content', url: '/admin/content', icon: FileText },
  { title: 'Messages', url: '/admin/messages', icon: MessageSquare },
  { title: 'Settings', url: '/admin/settings', icon: Settings },
];

const AdminSidebar = () => {
  const { logout } = useAdmin();
  const { open, setOpen } = useSidebar();
  const location = useLocation();
  
  const isActive = (url: string, end?: boolean) => {
    if (end) return location.pathname === url;
    return location.pathname.startsWith(url);
  };

  return (
    <Sidebar 
      variant="inset" 
      collapsible="icon"
      className="border-r border-border/50 bg-sidebar-background"
    >
      <SidebarHeader className="border-b border-border/50 p-4">
        <div className="flex items-center justify-between">
          {open ? (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="h-10 w-10 rounded-xl admin-gradient-bg flex items-center justify-center shadow-md shadow-primary/20">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-foreground tracking-tight">Portfolio</span>
                <span className="text-xs text-muted-foreground font-medium">Admin Panel</span>
              </div>
            </motion.div>
          ) : (
            <div className="h-10 w-10 rounded-xl admin-gradient-bg flex items-center justify-center mx-auto shadow-md shadow-primary/20">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
          )}
          {open && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all duration-200"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          )}
        </div>
      </SidebarHeader>
      
      <SidebarContent className="p-3">
        {!open && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(true)}
            className="h-8 w-8 mx-auto mb-3 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all duration-200"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
        <SidebarMenu className="space-y-1.5">
          {navItems.map((item, index) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <NavLink
                  to={item.url}
                  end={item.end}
                  className={cn(
                    "admin-nav-item w-full group",
                    isActive(item.url, item.end) && "active"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <item.icon className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110",
                    isActive(item.url, item.end) && "text-primary"
                  )} />
                  {open && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="truncate"
                    >
                      {item.title}
                    </motion.span>
                  )}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarFooter className="border-t border-border/50 p-3 space-y-1.5">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="View Site">
              <a 
                href="/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="admin-nav-item w-full group"
              >
                <ExternalLink className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                {open && <span>View Site</span>}
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Logout">
              <button
                onClick={logout}
                className="admin-nav-item w-full text-destructive hover:text-destructive group"
              >
                <LogOut className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                {open && <span>Logout</span>}
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;