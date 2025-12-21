import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  getAllSidebarContent, 
  createSidebarContent, 
  updateSidebarContent, 
  deleteSidebarContent,
  SidebarContent 
} from '@/services/sidebarService';
import { toast } from 'sonner';
import { Loader2, Plus, Trash2, Edit2, Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const typeOptions = [
  { value: 'email', label: 'Email', icon: Mail },
  { value: 'phone', label: 'Phone', icon: Phone },
  { value: 'location', label: 'Location', icon: MapPin },
  { value: 'link', label: 'Link', icon: LinkIcon },
  { value: 'text', label: 'Text', icon: Mail },
];

const getIconComponent = (type: string) => {
  const option = typeOptions.find(opt => opt.value === type);
  return option ? option.icon : Mail;
};

const SidebarContentEditor: React.FC = () => {
  const [content, setContent] = useState<SidebarContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<SidebarContent | null>(null);
  const [formData, setFormData] = useState({
    key: '',
    value: '',
    type: 'email',
    is_active: true,
    sort_order: 0
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const data = await getAllSidebarContent();
    setContent(data);
    setLoading(false);
  };

  const handleOpenDialog = (item?: SidebarContent) => {
    if (item) {
      setEditingContent(item);
      setFormData({
        key: item.key,
        value: item.value,
        type: item.type,
        is_active: item.is_active,
        sort_order: item.sort_order
      });
    } else {
      setEditingContent(null);
      setFormData({
        key: '',
        value: '',
        type: 'email',
        is_active: true,
        sort_order: content.length
      });
    }
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.key || !formData.value) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSaving(true);
    
    if (editingContent) {
      const success = await updateSidebarContent(editingContent.id, formData);
      if (success) {
        toast.success('Content updated successfully');
        loadContent();
        setDialogOpen(false);
      } else {
        toast.error('Failed to update content');
      }
    } else {
      const newContent = await createSidebarContent(formData);
      if (newContent) {
        toast.success('Content created successfully');
        loadContent();
        setDialogOpen(false);
      } else {
        toast.error('Failed to create content');
      }
    }
    
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content?')) return;
    
    const success = await deleteSidebarContent(id);
    if (success) {
      toast.success('Content deleted successfully');
      loadContent();
    } else {
      toast.error('Failed to delete content');
    }
  };

  const handleToggleActive = async (item: SidebarContent) => {
    const success = await updateSidebarContent(item.id, { is_active: !item.is_active });
    if (success) {
      toast.success(`Content ${!item.is_active ? 'activated' : 'deactivated'}`);
      loadContent();
    } else {
      toast.error('Failed to update content');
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
          <Mail className="h-5 w-5 text-primary" />
          Contact Info (Right Sidebar)
        </CardTitle>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} size="sm" className="gap-2">
              <Plus className="h-4 w-4" /> Add Content
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingContent ? 'Edit Content' : 'Add Content'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="key">Key (identifier)</Label>
                <Input
                  id="key"
                  value={formData.key}
                  onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                  placeholder="email"
                  disabled={!!editingContent}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="value">Value</Label>
                <Input
                  id="value"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  placeholder="hello@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {typeOptions.map((option) => (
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
                {editingContent ? 'Update Content' : 'Add Content'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="popLayout">
          {content.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No sidebar content yet. Add one to get started.</p>
          ) : (
            <div className="space-y-2">
              {content.map((item) => {
                const IconComponent = getIconComponent(item.type);
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${item.is_active ? 'border-border/40' : 'border-border/20 opacity-50'} bg-card hover:bg-muted/50 transition-colors`}
                  >
                    <IconComponent className="h-5 w-5 text-primary" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.key}</p>
                      <p className="text-sm text-muted-foreground truncate">{item.value}</p>
                    </div>
                    <Switch
                      checked={item.is_active}
                      onCheckedChange={() => handleToggleActive(item)}
                    />
                    <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(item)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="text-destructive hover:text-destructive">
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

export default SidebarContentEditor;
