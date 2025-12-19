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
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return null;
  }
  
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full bg-background">
        <AdminSidebar />
        
        <div className="flex flex-1 flex-col min-w-0">
          <AdminHeader />
          
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 bg-muted/30">
            <div className="mx-auto max-w-7xl animate-fade-in">
              <Routes>
                <Route path="/" element={<ProjectsManager />} />
                <Route path="/create" element={<CreateProject />} />
                <Route path="/edit/:id" element={<EditProject />} />
                <Route path="/content" element={<ContentManager />} />
                <Route path="/messages" element={<MessagesManager />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Routes>
            </div>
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
              border: '1px solid hsl(var(--border))',
            }
          }}
        />
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;