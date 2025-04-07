import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  Laptop, 
  BellRing, 
  Bell, 
  Mail,
  Lock,
  Globe,
  UserCog,
  Database,
  CloudCog,
  MonitorSmartphone,
  Share2,
  Palette,
  Check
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const Settings = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [theme, setTheme] = useState('system');
  const [isLoading, setIsLoading] = useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };

  const handleSaveSettings = () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Settings saved successfully', {
        description: 'Your preferences have been updated.',
      });
      setIsLoading(false);
    }, 800);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-3">
          <SettingsIcon className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
            <p className="text-muted-foreground">
              Manage your account settings and preferences
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:w-[600px] mb-6">
            <TabsTrigger value="general" className="flex gap-2 items-center">
              <UserCog className="h-4 w-4" /> General
            </TabsTrigger>
            <TabsTrigger value="appearance" className="flex gap-2 items-center">
              <Palette className="h-4 w-4" /> Appearance
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex gap-2 items-center">
              <BellRing className="h-4 w-4" /> Notifications
            </TabsTrigger>
            <TabsTrigger value="advanced" className="flex gap-2 items-center">
              <Database className="h-4 w-4" /> Advanced
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="general" className="space-y-4">
            <Card className="border-border/40 shadow-sm settings-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" /> 
                  Profile Information
                </CardTitle>
                <CardDescription>
                  Update your account settings and profile information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Display Name</Label>
                    <Input id="name" placeholder="Your Name" defaultValue="Admin User" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="admin@example.com" defaultValue="admin@example.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Select defaultValue="admin">
                      <SelectTrigger id="role">
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Administrator</SelectItem>
                        <SelectItem value="editor">Editor</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger id="language">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                        <SelectItem value="it">Italian</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button onClick={handleSaveSettings} disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save changes'}
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-border/40 shadow-sm settings-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" /> 
                  Security
                </CardTitle>
                <CardDescription>
                  Manage your security settings and login preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Change Password</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input id="password" type="password" placeholder="Current password" />
                    <Input id="new-password" type="password" placeholder="New password" />
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Two-factor Authentication</Label>
                    <p className="text-muted-foreground text-sm">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Badge variant="outline" className="border-amber-500/30 text-amber-500 bg-amber-500/10">
                    Not Enabled
                  </Badge>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button onClick={handleSaveSettings} disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save changes'}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-4">
            <Card className="border-border/40 shadow-sm settings-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-primary" /> 
                  Theme Preferences
                </CardTitle>
                <CardDescription>
                  Customize the appearance of your dashboard
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Theme Mode</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div 
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-all
                        ${theme === 'light' ? 'border-primary bg-primary/5' : 'border-border/40 hover:border-primary/40'}`}
                      onClick={() => setTheme('light')}
                    >
                      <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center">
                        <Sun className="h-6 w-6 text-amber-500" />
                      </div>
                      <span className="font-medium">Light Mode</span>
                    </div>
                    <div 
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-all
                        ${theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border/40 hover:border-primary/40'}`}
                      onClick={() => setTheme('dark')}
                    >
                      <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center">
                        <Moon className="h-6 w-6 text-indigo-400" />
                      </div>
                      <span className="font-medium">Dark Mode</span>
                    </div>
                    <div 
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-all
                        ${theme === 'system' ? 'border-primary bg-primary/5' : 'border-border/40 hover:border-primary/40'}`}
                      onClick={() => setTheme('system')}
                    >
                      <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center">
                        <Laptop className="h-6 w-6 text-blue-500" />
                      </div>
                      <span className="font-medium">System Default</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-medium">Color Scheme</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="h-12 rounded-lg bg-[#7C3AED] cursor-pointer p-1.5">
                      <div className="h-full rounded-md border-2 border-white flex items-center justify-center">
                        <Check className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <div className="h-12 rounded-lg bg-[#0891B2] cursor-pointer"></div>
                    <div className="h-12 rounded-lg bg-[#10B981] cursor-pointer"></div>
                    <div className="h-12 rounded-lg bg-[#F59E0B] cursor-pointer"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Reduced Motion</Label>
                    <p className="text-muted-foreground text-sm">
                      Reduce the motion of the user interface
                    </p>
                  </div>
                  <Switch defaultChecked={false} />
                </div>

                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Compact Mode</Label>
                    <p className="text-muted-foreground text-sm">
                      Make the UI more compact with smaller elements
                    </p>
                  </div>
                  <Switch defaultChecked={false} />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button onClick={handleSaveSettings} disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save changes'}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <Card className="border-border/40 shadow-sm settings-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" /> 
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Configure how and when you receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Email Notifications</Label>
                    <p className="text-muted-foreground text-sm">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch 
                    checked={emailNotifications} 
                    onCheckedChange={setEmailNotifications} 
                    className="data-[state=checked]:bg-primary"
                  />
                </div>
                
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Push Notifications</Label>
                    <p className="text-muted-foreground text-sm">
                      Receive notifications in the browser
                    </p>
                  </div>
                  <Switch 
                    checked={pushNotifications} 
                    onCheckedChange={setPushNotifications}
                    className="data-[state=checked]:bg-primary" 
                  />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Notification Types</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <Mail className="h-5 w-5 text-blue-500" />
                        </div>
                        <div>
                          <p className="font-medium">New Contact Messages</p>
                          <p className="text-muted-foreground text-sm">When visitors send you messages</p>
                        </div>
                      </div>
                      <Switch defaultChecked className="data-[state=checked]:bg-primary" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-green-500/10 flex items-center justify-center">
                          <CloudCog className="h-5 w-5 text-green-500" />
                        </div>
                        <div>
                          <p className="font-medium">Deployment Updates</p>
                          <p className="text-muted-foreground text-sm">When your site is deployed</p>
                        </div>
                      </div>
                      <Switch defaultChecked className="data-[state=checked]:bg-primary" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-red-500/10 flex items-center justify-center">
                          <Share2 className="h-5 w-5 text-red-500" />
                        </div>
                        <div>
                          <p className="font-medium">Social Interactions</p>
                          <p className="text-muted-foreground text-sm">When someone interacts with your posts</p>
                        </div>
                      </div>
                      <Switch defaultChecked={false} className="data-[state=checked]:bg-primary" />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button onClick={handleSaveSettings} disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save changes'}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4">
            <Card className="border-border/40 shadow-sm settings-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-primary" /> 
                  Advanced Settings
                </CardTitle>
                <CardDescription>
                  Configure advanced options and integrations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Developer Mode</Label>
                    <p className="text-muted-foreground text-sm">
                      Enable advanced debugging features
                    </p>
                  </div>
                  <Switch defaultChecked={false} className="data-[state=checked]:bg-primary" />
                </div>
                
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">API Access</Label>
                    <p className="text-muted-foreground text-sm">
                      Allow external applications to access your data
                    </p>
                  </div>
                  <Switch defaultChecked={true} className="data-[state=checked]:bg-primary" />
                </div>
                
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Analytics Tracking</Label>
                    <p className="text-muted-foreground text-sm">
                      Collect usage data to improve the application
                    </p>
                  </div>
                  <Switch defaultChecked={true} className="data-[state=checked]:bg-primary" />
                </div>

                <div className="pt-4">
                  <Button variant="destructive">
                    Reset All Settings
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" className="border-border/40">Export Settings</Button>
                <Button onClick={handleSaveSettings} disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save changes'}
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
