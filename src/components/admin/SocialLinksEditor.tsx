import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  getAllSocialLinks, 
  createSocialLink, 
  updateSocialLink, 
  deleteSocialLink,
  SocialLink 
} from '@/services/sidebarService';
import { toast } from 'sonner';
import { Loader2, Plus, Trash2, Edit2, GripVertical, Github, Linkedin, Twitter, Instagram, Code, Globe, Youtube, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconOptions = [
  { value: 'github', label: 'GitHub', icon: Github },
  { value: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { value: 'twitter', label: 'Twitter', icon: Twitter },
  { value: 'instagram', label: 'Instagram', icon: Instagram },
  { value: 'codepen', label: 'CodePen', icon: Code },
  { value: 'youtube', label: 'YouTube', icon: Youtube },
  { value: 'facebook', label: 'Facebook', icon: Facebook },
  { value: 'website', label: 'Website', icon: Globe },
];

const getIconComponent = (iconName: string) => {
  const iconOption = iconOptions.find(opt => opt.value === iconName.toLowerCase());
  return iconOption ? iconOption.icon : Globe;
};

const SocialLinksEditor: React.FC = () => {
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<SocialLink | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    icon: 'github',
    is_active: true,
    sort_order: 0
  });

  useEffect(() => {
    loadLinks();
  }, []);

  const loadLinks = async () => {
    setLoading(true);
    const data = await getAllSocialLinks();
    setLinks(data);
    setLoading(false);
  };

  const handleOpenDialog = (link?: SocialLink) => {
    if (link) {
      setEditingLink(link);
      setFormData({
        name: link.name,
        url: link.url,
        icon: link.icon,
        is_active: link.is_active,
        sort_order: link.sort_order
      });
    } else {
      setEditingLink(null);
      setFormData({
        name: '',
        url: '',
        icon: 'github',
        is_active: true,
        sort_order: links.length
      });
    }
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.name || !formData.url) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSaving(true);
    
    if (editingLink) {
      const success = await updateSocialLink(editingLink.id, formData);
      if (success) {
        toast.success('Social link updated successfully');
        loadLinks();
        setDialogOpen(false);
      } else {
        toast.error('Failed to update social link');
      }
    } else {
      const newLink = await createSocialLink(formData);
      if (newLink) {
        toast.success('Social link created successfully');
        loadLinks();
        setDialogOpen(false);
      } else {
        toast.error('Failed to create social link');
      }
    }
    
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this social link?')) return;
    
    const success = await deleteSocialLink(id);
    if (success) {
      toast.success('Social link deleted successfully');
      loadLinks();
    } else {
      toast.error('Failed to delete social link');
    }
  };

  const handleToggleActive = async (link: SocialLink) => {
    const success = await updateSocialLink(link.id, { is_active: !link.is_active });
    if (success) {
      toast.success(`Social link ${!link.is_active ? 'activated' : 'deactivated'}`);
      loadLinks();
    } else {
      toast.error('Failed to update social link');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card className="border-border/40 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          Social Links (Left Sidebar)
        </CardTitle>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} size="sm" className="gap-2">
              <Plus className="h-4 w-4" /> Add Link
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingLink ? 'Edit Social Link' : 'Add Social Link'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="GitHub"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url">URL</Label>
                <Input
                  id="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://github.com/username"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="icon">Icon</Label>
                <Select
                  value={formData.icon}
                  onValueChange={(value) => setFormData({ ...formData, icon: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <option.icon className="h-4 w-4" />
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="is_active">Active</Label>
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sort_order">Sort Order</Label>
                <Input
                  id="sort_order"
                  type="number"
                  value={formData.sort_order}
                  onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                />
              </div>
              <Button onClick={handleSave} disabled={saving} className="w-full">
                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                {editingLink ? 'Update Link' : 'Add Link'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="popLayout">
          {links.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No social links yet. Add one to get started.</p>
          ) : (
            <div className="space-y-2">
              {links.map((link) => {
                const IconComponent = getIconComponent(link.icon);
                return (
                  <motion.div
                    key={link.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${link.is_active ? 'border-border/40' : 'border-border/20 opacity-50'} bg-card hover:bg-muted/50 transition-colors`}
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    <IconComponent className="h-5 w-5 text-primary" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{link.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{link.url}</p>
                    </div>
                    <Switch
                      checked={link.is_active}
                      onCheckedChange={() => handleToggleActive(link)}
                    />
                    <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(link)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(link.id)} className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};

export default SocialLinksEditor;
