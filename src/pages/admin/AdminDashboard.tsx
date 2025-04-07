
import { useEffect } from 'react';
import { useNavigate, Routes, Route } from 'react-router-dom';
import { useAdmin } from '@/contexts/AdminContext';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import ProjectsManager from '@/components/admin/ProjectsManager';
import CreateProject from '@/components/admin/CreateProject';
import EditProject from '@/components/admin/EditProject';
import { SidebarProvider } from '@/components/ui/sidebar';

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
  
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <AdminSidebar />
        
        <div className="flex flex-1 flex-col overflow-hidden">
          <AdminHeader />
          
          <main className="flex-1 overflow-auto p-4 md:p-6">
            <Routes>
              <Route path="/" element={<ProjectsManager />} />
              <Route path="/create" element={<CreateProject />} />
              <Route path="/edit/:id" element={<EditProject />} />
            </Routes>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;
