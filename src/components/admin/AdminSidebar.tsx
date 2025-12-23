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
  Terminal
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
      className="border-r"
      style={{ 
        background: 'hsl(217 45% 10%)', 
        borderColor: 'hsl(217 30% 18%)' 
      }}
    >
      <SidebarHeader className="p-4" style={{ borderBottom: '1px solid hsl(217 30% 18%)' }}>
        <div className="flex items-center justify-between">
          {open ? (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div 
                className="h-10 w-10 rounded-lg flex items-center justify-center"
                style={{ 
                  background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                  boxShadow: '0 4px 15px hsl(166 100% 70% / 0.3)'
                }}
              >
                <Terminal className="h-5 w-5" style={{ color: 'hsl(217 45% 10%)' }} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold tracking-tight" style={{ color: 'hsl(210 40% 95%)' }}>Portfolio</span>
                <span className="text-xs font-mono" style={{ color: 'hsl(166 100% 70%)' }}>admin</span>
              </div>
            </motion.div>
          ) : (
            <div 
              className="h-10 w-10 rounded-lg flex items-center justify-center mx-auto"
              style={{ 
                background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                boxShadow: '0 4px 15px hsl(166 100% 70% / 0.3)'
              }}
            >
              <Terminal className="h-5 w-5" style={{ color: 'hsl(217 45% 10%)' }} />
            </div>
          )}
          {open && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="h-8 w-8 rounded-md transition-all duration-200"
              style={{ color: 'hsl(217 15% 55%)' }}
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
            className="h-8 w-8 mx-auto mb-3 rounded-md transition-all duration-200"
            style={{ color: 'hsl(217 15% 55%)' }}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
        <SidebarMenu className="space-y-1">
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
                  )} style={{ color: isActive(item.url, item.end) ? 'hsl(166 100% 70%)' : 'inherit' }} />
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
      
      <SidebarFooter className="p-3 space-y-1" style={{ borderTop: '1px solid hsl(217 30% 18%)' }}>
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
                className="admin-nav-item w-full group"
                style={{ color: 'hsl(0 84% 60%)' }}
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