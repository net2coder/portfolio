import { useEffect } from 'react';
import { useNavigate, Routes, Route, Navigate } from 'react-router-dom';
import { useAdmin } from '@/contexts/AdminContext';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import ProjectsManager from '@/components/admin/ProjectsManager';
import CreateProject from '@/components/admin/CreateProject';
import EditProject from '@/components/admin/EditProject';
import Settings from '@/pages/admin/Settings';
import ContentManager from '@/pages/admin/ContentManager';
import MessagesManager from '@/components/admin/MessagesManager';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Toaster } from 'sonner';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const { isAuthenticated, isLoading } = useAdmin();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, isLoading, navigate]);
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--admin-bg))]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="relative">
            <div className="h-12 w-12 rounded-2xl admin-gradient-bg flex items-center justify-center shadow-lg shadow-primary/30">
              <Loader2 className="h-6 w-6 animate-spin text-primary-foreground" />
            </div>
          </div>
          <p className="text-muted-foreground font-medium">Loading dashboard...</p>
        </motion.div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return null;
  }
  
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full bg-[hsl(var(--admin-bg))]">
        <AdminSidebar />
        
        <div className="flex flex-1 flex-col min-w-0">
          <AdminHeader />
          
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-7xl"
            >
              <Routes>
                <Route path="/" element={<ProjectsManager />} />
                <Route path="/create" element={<CreateProject />} />
                <Route path="/edit/:id" element={<EditProject />} />
                <Route path="/content" element={<ContentManager />} />
                <Route path="/messages" element={<MessagesManager />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Routes>
            </motion.div>
          </main>
        </div>
        
        <Toaster 
          position="top-right" 
          richColors 
          closeButton
          toastOptions={{
            style: { 
              background: 'hsl(var(--card))',
              color: 'hsl(var(--card-foreground))',
              border: '1px solid hsl(var(--border) / 0.5)',
              borderRadius: '1rem',
              boxShadow: '0 10px 40px -10px hsl(var(--primary) / 0.15)',
            }
          }}
        />
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;