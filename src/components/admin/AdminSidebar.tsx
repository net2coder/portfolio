
import { NavLink } from 'react-router-dom';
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
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Palette,
  User,
  Github,
  MessageSquarePlus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';

const AdminSidebar = () => {
  const { username, logout } = useAdmin();
  const { open, setOpen } = useSidebar();
  
  // Animation variants
  const itemVariants = {
    expanded: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.3 
      }
    },
    collapsed: { 
      opacity: 0, 
      x: -10,
      transition: { 
        duration: 0.2 
      }
    }
  };
  
  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center justify-between px-4 py-3">
          {open && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2"
            >
              <Palette className="text-primary" size={26} />
              <span className="font-semibold gradient-text bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">Portfolio Admin</span>
            </motion.div>
          )}
          {!open && <Palette className="text-primary mx-auto" size={26} />}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(!open)}
            className="ml-auto text-muted-foreground hover:text-primary transition-colors"
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          >
            <motion.div
              animate={{ rotate: open ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              {open ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </motion.div>
          </Button>
        </div>
        {open && username && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 pb-3 pt-1"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                {username.charAt(0).toUpperCase()}
              </div>
              <div className="truncate">
                <p className="text-sm font-medium">{username}</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
            </div>
          </motion.div>
        )}
      </SidebarHeader>
      
      <SidebarContent className="no-scrollbar">
        <SidebarMenu>
          <motion.div 
            initial="initial"
            animate={open ? "expanded" : "collapsed"}
          >
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Projects">
                <NavLink
                  to="/admin"
                  className={({ isActive }) => 
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors duration-200"
                  }
                  end
                >
                  <LayoutDashboard size={22} />
                  <motion.span variants={itemVariants}>Projects</motion.span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Add New Project">
                <NavLink
                  to="/admin/create"
                  className={({ isActive }) => 
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors duration-200"
                  }
                >
                  <PlusCircle size={22} />
                  <motion.span variants={itemVariants}>Add New Project</motion.span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Documentation">
                <NavLink
                  to="/admin/docs"
                  className={({ isActive }) => 
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors duration-200"
                  }
                >
                  <BookOpen size={22} />
                  <motion.span variants={itemVariants}>Documentation</motion.span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Messages">
                <NavLink
                  to="/admin/messages"
                  className={({ isActive }) => 
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors duration-200"
                  }
                >
                  <MessageSquarePlus size={22} />
                  <motion.span variants={itemVariants}>Messages</motion.span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Profile">
                <NavLink
                  to="/admin/profile"
                  className={({ isActive }) => 
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors duration-200"
                  }
                >
                  <User size={22} />
                  <motion.span variants={itemVariants}>Profile</motion.span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings">
                <NavLink
                  to="/admin/settings"
                  className={({ isActive }) => 
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors duration-200"
                  }
                >
                  <Settings size={22} />
                  <motion.span variants={itemVariants}>Settings</motion.span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="GitHub">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  <Github size={22} />
                  <motion.span variants={itemVariants}>GitHub</motion.span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </motion.div>
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarFooter>
        <div className="p-4">
          <Button 
            variant="outline" 
            className="w-full justify-start gap-2 bg-transparent border-border hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30 transition-colors"
            onClick={logout}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;
