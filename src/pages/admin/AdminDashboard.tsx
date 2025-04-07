
import { useEffect } from 'react';
import { useNavigate, Routes, Route, Navigate } from 'react-router-dom';
import { useAdmin } from '@/contexts/AdminContext';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import ProjectsManager from '@/components/admin/ProjectsManager';
import CreateProject from '@/components/admin/CreateProject';
import EditProject from '@/components/admin/EditProject';
import Settings from '@/pages/admin/Settings';
import Documentation from '@/pages/admin/Documentation';
import Messages from '@/pages/admin/Messages';
import Profile from '@/pages/admin/Profile';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'sonner';

const AdminDashboard = () => {
  const { isAuthenticated } = useAdmin();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);
  
  if (!isAuthenticated) {
    return null; // Don't render anything if not authenticated
  }
  
  // Page transition animations
  const pageVariants = {
    initial: {
      opacity: 0,
    },
    in: {
      opacity: 1,
    },
    out: {
      opacity: 0,
    },
  };
  
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <AdminSidebar />
        
        <div className="flex flex-1 flex-col overflow-hidden">
          <AdminHeader />
          
          <motion.main 
            className="flex-1 overflow-auto p-4 md:p-6"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<ProjectsManager />} />
                <Route path="/create" element={<CreateProject />} />
                <Route path="/edit/:id" element={<EditProject />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/docs" element={<Documentation />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Routes>
            </AnimatePresence>
          </motion.main>
        </div>
        
        <Toaster 
          position="top-right" 
          richColors 
          closeButton
          toastOptions={{
            style: { 
              background: 'hsl(var(--card))',
              color: 'hsl(var(--card-foreground))',
              border: '1px solid hsl(var(--border))',
            }
          }}
        />
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;
