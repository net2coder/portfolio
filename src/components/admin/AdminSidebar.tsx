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
  Home
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAdmin } from '@/contexts/AdminContext';
import { cn } from '@/lib/utils';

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
      className="border-r border-border bg-card"
    >
      <SidebarHeader className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          {open ? (
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">P</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">Portfolio</span>
                <span className="text-xs text-muted-foreground">Admin Panel</span>
              </div>
            </div>
          ) : (
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center mx-auto">
              <span className="text-primary-foreground font-bold text-lg">P</span>
            </div>
          )}
          {open && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          )}
        </div>
      </SidebarHeader>
      
      <SidebarContent className="p-3">
        <SidebarMenu className="space-y-1">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <NavLink
                  to={item.url}
                  end={item.end}
                  className={cn(
                    "admin-nav-item w-full",
                    isActive(item.url, item.end) && "active"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {open && <span className="truncate">{item.title}</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarFooter className="border-t border-border p-3 space-y-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="View Site">
              <a 
                href="/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="admin-nav-item w-full"
              >
                <Home className="h-5 w-5 shrink-0" />
                {open && <span>View Site</span>}
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Logout">
              <button
                onClick={logout}
                className="admin-nav-item w-full text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="h-5 w-5 shrink-0" />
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