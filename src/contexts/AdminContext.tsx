
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

type AdminContextType = {
  isAuthenticated: boolean;
  username: string; // Added username property
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Mock admin credentials - In a real app, this would be validated against a secure API
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'password123';

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>(''); // Added username state
  const { toast } = useToast();
  
  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('admin-token');
    const savedUsername = localStorage.getItem('admin-username');
    
    if (token) {
      setIsAuthenticated(true);
      if (savedUsername) {
        setUsername(savedUsername);
      }
    }
  }, []);
  
  const login = async (username: string, password: string): Promise<boolean> => {
    // In a real app, this would call an API
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      // Store authentication token and username
      localStorage.setItem('admin-token', 'mock-jwt-token');
      localStorage.setItem('admin-username', username);
      setIsAuthenticated(true);
      setUsername(username);
      toast({
        title: "Login successful",
        description: "Welcome to the admin dashboard.",
      });
      return true;
    } else {
      toast({
        title: "Login failed",
        description: "Invalid username or password.",
        variant: "destructive",
      });
      return false;
    }
  };
  
  const logout = () => {
    localStorage.removeItem('admin-token');
    localStorage.removeItem('admin-username');
    setIsAuthenticated(false);
    setUsername('');
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
  };
  
  return (
    <AdminContext.Provider value={{ isAuthenticated, username, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = (): AdminContextType => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
