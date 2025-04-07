
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Briefcase, 
  MapPin, 
  Globe, 
  Twitter, 
  Github, 
  Linkedin,
  Instagram,
  Edit2,
  Camera,
  Check,
  X
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useAdmin } from '@/contexts/AdminContext';

interface ProfileData {
  fullName: string;
  jobTitle: string;
  email: string;
  location: string;
  bio: string;
  website: string;
  twitter: string;
  github: string;
  linkedin: string;
  instagram: string;
}

const Profile = () => {
  const { username } = useAdmin();
  const { toast } = useToast();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingSocial, setIsEditingSocial] = useState(false);
  
  const [profileData, setProfileData] = useState<ProfileData>({
    fullName: 'Admin User',
    jobTitle: 'Full Stack Developer',
    email: 'admin@example.com',
    location: 'San Francisco, CA',
    bio: 'Experienced full stack developer with a passion for creating beautiful and functional web applications. Specialized in React, Node.js, and modern JavaScript frameworks.',
    website: 'https://example.com',
    twitter: 'twitter_handle',
    github: 'github_handle',
    linkedin: 'linkedin_handle',
    instagram: 'instagram_handle'
  });
  
  const [formData, setFormData] = useState<ProfileData>({...profileData});
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleProfileSave = () => {
    setProfileData({
      ...profileData,
      fullName: formData.fullName,
      jobTitle: formData.jobTitle,
      email: formData.email,
      location: formData.location,
      bio: formData.bio
    });
    
    setIsEditingProfile(false);
    
    toast({
      title: "Profile updated",
      description: "Your profile information has been updated successfully.",
    });
  };
  
  const handleSocialSave = () => {
    setProfileData({
      ...profileData,
      website: formData.website,
      twitter: formData.twitter,
      github: formData.github,
      linkedin: formData.linkedin,
      instagram: formData.instagram
    });
    
    setIsEditingSocial(false);
    
    toast({
      title: "Social links updated",
      description: "Your social media links have been updated successfully.",
    });
  };
  
  const cancelProfileEdit = () => {
    setFormData({...profileData});
    setIsEditingProfile(false);
  };
  
  const cancelSocialEdit = () => {
    setFormData({...profileData});
    setIsEditingSocial(false);
  };
  
  // Animation variants
  const containerAnimation = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };
  
  return (
    <motion.div 
      className="space-y-6 max-w-4xl mx-auto"
      variants={containerAnimation}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemAnimation}>
        <div className="flex items-center gap-2">
          <User size={28} className="text-primary" />
          <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        </div>
        <p className="text-muted-foreground mt-1">
          Manage your personal information and connect your social accounts
        </p>
      </motion.div>

      <motion.div variants={itemAnimation} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 border-border/40">
          <CardHeader className="bg-muted/30 border-b border-border/20">
            <CardTitle className="text-xl flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              User Profile
            </CardTitle>
            <CardDescription>
              Your public profile information
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 flex flex-col items-center text-center">
            <div className="relative group">
              <Avatar className="h-28 w-28 border-2 border-border mb-4">
                <AvatarImage src="" />
                <AvatarFallback className="bg-primary/20 text-primary text-3xl">
                  {profileData.fullName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-4 right-0 bg-primary text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={16} />
              </button>
            </div>
            
            <h2 className="text-xl font-bold">{profileData.fullName}</h2>
            <p className="text-sm text-muted-foreground">{profileData.jobTitle}</p>
            
            <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
              <MapPin size={14} />
              <span>{profileData.location}</span>
            </div>
            
            <Separator className="my-4" />
            
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              <Button variant="outline" size="sm" className="h-8">
                <Globe className="h-3.5 w-3.5 mr-1" />
                Website
              </Button>
              <Button variant="outline" size="sm" className="h-8">
                <Github className="h-3.5 w-3.5 mr-1" />
                GitHub
              </Button>
              <Button variant="outline" size="sm" className="h-8">
                <Twitter className="h-3.5 w-3.5 mr-1" />
                Twitter
              </Button>
            </div>
            
            <p className="text-sm mt-6 italic">
              Logged in as <span className="font-medium text-primary">{username}</span>
            </p>
          </CardContent>
        </Card>

        <Card className="col-span-1 md:col-span-2 border-border/40">
          <CardHeader className="bg-muted/30 border-b border-border/20">
            <CardTitle className="text-xl flex items-center gap-2">
              <Edit2 className="h-5 w-5 text-primary" />
              Edit Information
            </CardTitle>
            <CardDescription>
              Update your profile and account settings
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Tabs defaultValue="profile">
              <TabsList className="mb-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="social">Social Links</TabsTrigger>
              </TabsList>
              
              <TabsContent value="profile">
                <div className="space-y-4">
                  {isEditingProfile ? (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="fullName">Full Name</Label>
                          <Input 
                            id="fullName" 
                            name="fullName" 
                            value={formData.fullName}
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="jobTitle">Job Title</Label>
                          <Input 
                            id="jobTitle" 
                            name="jobTitle" 
                            value={formData.jobTitle}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input 
                            id="email" 
                            name="email" 
                            type="email" 
                            value={formData.email}
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <Input 
                            id="location" 
                            name="location" 
                            value={formData.location}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea 
                          id="bio" 
                          name="bio" 
                          rows={4}
                          value={formData.bio}
                          onChange={handleInputChange}
                        />
                      </div>
                      
                      <div className="flex justify-end gap-2 mt-4">
                        <Button 
                          variant="outline" 
                          onClick={cancelProfileEdit}
                          className="border-border/40"
                        >
                          <X className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                        <Button onClick={handleProfileSave}>
                          <Check className="h-4 w-4 mr-1" />
                          Save Changes
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          <div>
                            <h3 className="text-sm font-medium text-muted-foreground">Full Name</h3>
                            <p>{profileData.fullName}</p>
                          </div>
                          
                          <div>
                            <h3 className="text-sm font-medium text-muted-foreground">Job Title</h3>
                            <p>{profileData.jobTitle}</p>
                          </div>
                          
                          <div className="mt-4">
                            <h3 className="text-sm font-medium text-muted-foreground">Email</h3>
                            <p>{profileData.email}</p>
                          </div>
                          
                          <div className="mt-4">
                            <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
                            <p>{profileData.location}</p>
                          </div>
                        </div>
                        
                        <div className="mt-4">
                          <h3 className="text-sm font-medium text-muted-foreground">Bio</h3>
                          <p className="text-sm mt-1">{profileData.bio}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <Button onClick={() => setIsEditingProfile(true)}>
                          <Edit2 className="h-4 w-4 mr-1" />
                          Edit Profile
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="social">
                <div className="space-y-4">
                  {isEditingSocial ? (
                    <>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <Globe className="h-5 w-5 text-muted-foreground mr-2" />
                          <Input 
                            name="website" 
                            placeholder="Website URL" 
                            value={formData.website}
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="flex items-center">
                          <Twitter className="h-5 w-5 text-muted-foreground mr-2" />
                          <Input 
                            name="twitter" 
                            placeholder="Twitter username" 
                            value={formData.twitter}
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="flex items-center">
                          <Github className="h-5 w-5 text-muted-foreground mr-2" />
                          <Input 
                            name="github" 
                            placeholder="GitHub username" 
                            value={formData.github}
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="flex items-center">
                          <Linkedin className="h-5 w-5 text-muted-foreground mr-2" />
                          <Input 
                            name="linkedin" 
                            placeholder="LinkedIn username" 
                            value={formData.linkedin}
                            onChange={handleInputChange}
                          />
                        </div>
                        
                        <div className="flex items-center">
                          <Instagram className="h-5 w-5 text-muted-foreground mr-2" />
                          <Input 
                            name="instagram" 
                            placeholder="Instagram username" 
                            value={formData.instagram}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                      
                      <div className="flex justify-end gap-2 mt-4">
                        <Button 
                          variant="outline" 
                          onClick={cancelSocialEdit}
                          className="border-border/40"
                        >
                          <X className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                        <Button onClick={handleSocialSave}>
                          <Check className="h-4 w-4 mr-1" />
                          Save Changes
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <Globe className="h-5 w-5 text-muted-foreground mr-2" />
                          <span>{profileData.website}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <Twitter className="h-5 w-5 text-muted-foreground mr-2" />
                          <span>@{profileData.twitter}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <Github className="h-5 w-5 text-muted-foreground mr-2" />
                          <span>{profileData.github}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <Linkedin className="h-5 w-5 text-muted-foreground mr-2" />
                          <span>{profileData.linkedin}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <Instagram className="h-5 w-5 text-muted-foreground mr-2" />
                          <span>{profileData.instagram}</span>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <Button onClick={() => setIsEditingSocial(true)}>
                          <Edit2 className="h-4 w-4 mr-1" />
                          Edit Social Links
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Profile;
