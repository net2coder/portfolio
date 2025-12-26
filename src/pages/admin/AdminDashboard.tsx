import { useEffect } from 'react';
import { useNavigate, Routes, Route, Navigate } from 'react-router-dom';
import { useAdmin } from '@/contexts/AdminContext';
import SEO from '@/components/SEO';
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
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(217 33% 10%) 0%, hsl(217 45% 6%) 100%)' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="relative">
            <div 
              className="h-14 w-14 rounded-lg flex items-center justify-center"
              style={{ 
                background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                boxShadow: '0 8px 30px hsl(166 100% 70% / 0.3)'
              }}
            >
              <Loader2 className="h-7 w-7 animate-spin" style={{ color: 'hsl(217 45% 10%)' }} />
            </div>
          </div>
          <p className="font-medium" style={{ color: 'hsl(217 15% 55%)' }}>Loading dashboard...</p>
        </motion.div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return null;
  }
  
  return (
    <>
      <SEO
        title="Admin Dashboard | net2coder"
        description="Admin dashboard"
        noindex={true}
      />
      <SidebarProvider defaultOpen={true}>
        <div className="flex min-h-screen w-full" style={{ background: 'linear-gradient(135deg, hsl(217 33% 10%) 0%, hsl(217 45% 8%) 100%)' }}>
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
              background: 'hsl(217 45% 13%)',
              color: 'hsl(210 40% 95%)',
              border: '1px solid hsl(217 30% 20%)',
              borderRadius: '0.5rem',
              boxShadow: '0 10px 40px -10px hsl(0 0% 0% / 0.5)',
            }
          }}
        />
        </div>
      </SidebarProvider>
    </>
  );
};

export default AdminDashboard;