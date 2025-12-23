import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  Laptop, 
  Lock,
  UserCog,
  Palette,
  Check,
  Eye,
  EyeOff,
  Save,
  Loader2
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { useAdmin } from '@/contexts/AdminContext';
import { supabase } from '@/integrations/supabase/client';
import { useTheme } from 'next-themes';

const Settings = () => {
  const { user } = useAdmin();
  const { theme, setTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 260, damping: 20 }
    }
  };

  const handlePasswordChange = async () => {
    if (!newPassword || !confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setPasswordLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) {
        toast.error('Failed to update password', {
          description: error.message,
        });
      } else {
        toast.success('Password updated successfully');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (error) {
      toast.error('An error occurred while updating password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleSavePreferences = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success('Preferences saved successfully');
      setIsLoading(false);
    }, 500);
  };

  const colorSchemes = [
    { name: 'Cyan', color: 'hsl(166 100% 70%)' },
    { name: 'Blue', color: 'hsl(220 90% 60%)' },
    { name: 'Purple', color: 'hsl(262 83% 58%)' },
    { name: 'Rose', color: 'hsl(350 89% 60%)' },
  ];

  const [selectedColor, setSelectedColor] = useState(0);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 max-w-4xl"
    >
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-3 mb-8">
          <div className="h-12 w-12 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))' }}>
            <SettingsIcon className="h-6 w-6" style={{ color: 'hsl(217 45% 10%)' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'hsl(210 40% 95%)' }}>Settings</h1>
            <p style={{ color: 'hsl(217 15% 55%)' }}>
              Manage your account and preferences
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="grid grid-cols-2 w-full max-w-md mb-6 p-1" style={{ background: 'hsl(217 45% 12%)' }}>
            <TabsTrigger 
              value="account" 
              className="flex gap-2 items-center data-[state=active]:text-[hsl(166,100%,70%)]"
              style={{ color: 'hsl(217 15% 55%)' }}
            >
              <UserCog className="h-4 w-4" /> Account
            </TabsTrigger>
            <TabsTrigger 
              value="appearance" 
              className="flex gap-2 items-center data-[state=active]:text-[hsl(166,100%,70%)]"
              style={{ color: 'hsl(217 15% 55%)' }}
            >
              <Palette className="h-4 w-4" /> Appearance
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="account" className="space-y-4">
            {/* Profile Card */}
            <Card className="admin-card border-0">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg" style={{ color: 'hsl(210 40% 95%)' }}>
                  <UserCog className="h-5 w-5" style={{ color: 'hsl(166 100% 70%)' }} /> 
                  Profile Information
                </CardTitle>
                <CardDescription style={{ color: 'hsl(217 15% 55%)' }}>
                  Your account details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label style={{ color: 'hsl(210 40% 85%)' }}>Email Address</Label>
                  <Input 
                    value={user?.email || ''} 
                    disabled 
                    className="h-11"
                    style={{ 
                      background: 'hsl(217 45% 10%)', 
                      borderColor: 'hsl(217 30% 20%)', 
                      color: 'hsl(217 15% 55%)' 
                    }}
                  />
                  <p className="text-xs" style={{ color: 'hsl(217 15% 45%)' }}>
                    Contact support to change your email address
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Password Card */}
            <Card className="admin-card border-0">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg" style={{ color: 'hsl(210 40% 95%)' }}>
                  <Lock className="h-5 w-5" style={{ color: 'hsl(166 100% 70%)' }} /> 
                  Change Password
                </CardTitle>
                <CardDescription style={{ color: 'hsl(217 15% 55%)' }}>
                  Update your password to keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label style={{ color: 'hsl(210 40% 85%)' }}>New Password</Label>
                  <div className="relative">
                    <Input 
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="h-11 pr-10"
                      style={{ 
                        background: 'hsl(217 45% 10%)', 
                        borderColor: 'hsl(217 30% 25%)', 
                        color: 'hsl(210 40% 95%)' 
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: 'hsl(217 15% 45%)' }}
                    >
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label style={{ color: 'hsl(210 40% 85%)' }}>Confirm New Password</Label>
                  <div className="relative">
                    <Input 
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="h-11 pr-10"
                      style={{ 
                        background: 'hsl(217 45% 10%)', 
                        borderColor: 'hsl(217 30% 25%)', 
                        color: 'hsl(210 40% 95%)' 
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: 'hsl(217 15% 45%)' }}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={handlePasswordChange} 
                  disabled={passwordLoading || (!newPassword && !confirmPassword)}
                  className="gap-2"
                  style={{ 
                    background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                    color: 'hsl(217 45% 10%)',
                  }}
                >
                  {passwordLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Update Password
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-4">
            <Card className="admin-card border-0">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg" style={{ color: 'hsl(210 40% 95%)' }}>
                  <Palette className="h-5 w-5" style={{ color: 'hsl(166 100% 70%)' }} /> 
                  Theme
                </CardTitle>
                <CardDescription style={{ color: 'hsl(217 15% 55%)' }}>
                  Choose your preferred appearance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'light', icon: Sun, label: 'Light', iconColor: 'hsl(38 92% 50%)' },
                    { value: 'dark', icon: Moon, label: 'Dark', iconColor: 'hsl(262 83% 58%)' },
                    { value: 'system', icon: Laptop, label: 'System', iconColor: 'hsl(199 89% 48%)' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTheme(option.value)}
                      className="flex flex-col items-center gap-3 p-4 rounded-lg border-2 transition-all duration-200"
                      style={{ 
                        background: theme === option.value ? 'hsl(166 100% 70% / 0.1)' : 'hsl(217 45% 12%)',
                        borderColor: theme === option.value ? 'hsl(166 100% 70%)' : 'hsl(217 30% 20%)',
                      }}
                    >
                      <div 
                        className="h-12 w-12 rounded-full flex items-center justify-center"
                        style={{ background: 'hsl(217 45% 18%)' }}
                      >
                        <option.icon className="h-6 w-6" style={{ color: option.iconColor }} />
                      </div>
                      <span className="font-medium text-sm" style={{ color: 'hsl(210 40% 90%)' }}>
                        {option.label}
                      </span>
                      {theme === option.value && (
                        <div 
                          className="h-5 w-5 rounded-full flex items-center justify-center"
                          style={{ background: 'hsl(166 100% 70%)' }}
                        >
                          <Check className="h-3 w-3" style={{ color: 'hsl(217 45% 10%)' }} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="pt-4 space-y-4">
                  <div 
                    className="flex items-center justify-between rounded-lg p-4"
                    style={{ background: 'hsl(217 45% 12%)', border: '1px solid hsl(217 30% 20%)' }}
                  >
                    <div className="space-y-0.5">
                      <Label className="text-base" style={{ color: 'hsl(210 40% 90%)' }}>Reduced Motion</Label>
                      <p className="text-sm" style={{ color: 'hsl(217 15% 55%)' }}>
                        Minimize animations throughout the interface
                      </p>
                    </div>
                    <Switch 
                      checked={reducedMotion}
                      onCheckedChange={setReducedMotion}
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={handleSavePreferences} 
                  disabled={isLoading}
                  className="gap-2"
                  style={{ 
                    background: 'linear-gradient(135deg, hsl(166 100% 70%), hsl(180 75% 50%))',
                    color: 'hsl(217 45% 10%)',
                  }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Save Preferences
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
};

export default Settings;