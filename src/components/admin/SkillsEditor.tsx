import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { getSkills, createSkill, updateSkill, deleteSkill, Skill } from '@/services/contentService';
import { toast } from 'sonner';
import { Loader2, Save, Plus, Trash2, Edit } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const SkillsEditor: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'frontend' | 'backend' | 'tools'>('frontend');

  const emptySkill: Omit<Skill, 'id'> = {
    name: '',
    level: 50,
    category: 'frontend',
    sort_order: 0
  };

  const [formData, setFormData] = useState<Omit<Skill, 'id'>>(emptySkill);

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    setLoading(true);
    const data = await getSkills();
    setSkills(data);
    setLoading(false);
  };

  const filteredSkills = skills.filter(s => s.category === activeCategory);

  const handleSave = async () => {
    if (!formData.name) {
      toast.error('Please enter a skill name');
      return;
    }

    setSaving(true);

    if (editingSkill) {
      const success = await updateSkill(editingSkill.id, formData);
      if (success) {
        toast.success('Skill updated successfully');
        loadSkills();
      } else {
        toast.error('Failed to update skill');
      }
    } else {
      const categorySkills = skills.filter(s => s.category === formData.category);
      const newSkill = await createSkill({ ...formData, sort_order: categorySkills.length + 1 });
      if (newSkill) {
        toast.success('Skill added successfully');
        loadSkills();
      } else {
        toast.error('Failed to add skill');
      }
    }
    setSaving(false);
    setIsDialogOpen(false);
    setEditingSkill(null);
    setFormData(emptySkill);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;
    
    const success = await deleteSkill(id);
    if (success) {
      toast.success('Skill deleted successfully');
      loadSkills();
    } else {
      toast.error('Failed to delete skill');
    }
  };

  const openEditDialog = (skill: Skill) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name,
      level: skill.level,
      category: skill.category,
      sort_order: skill.sort_order
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingSkill(null);
    setFormData({ ...emptySkill, category: activeCategory });
    setIsDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Skills</CardTitle>
        <Button onClick={openCreateDialog}>
          <Plus className="h-4 w-4 mr-2" /> Add Skill
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="frontend">Frontend</TabsTrigger>
            <TabsTrigger value="backend">Backend</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
          </TabsList>
          
          {['frontend', 'backend', 'tools'].map((category) => (
            <TabsContent key={category} value={category} className="space-y-3">
              {skills.filter(s => s.category === category).map((skill) => (
                <div key={skill.id} className="border rounded-lg p-3 flex justify-between items-center">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button variant="ghost" size="icon" onClick={() => openEditDialog(skill)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(skill.id)} className="text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {skills.filter(s => s.category === category).length === 0 && (
                <p className="text-center text-muted-foreground py-8">No skills in this category.</p>
              )}
            </TabsContent>
          ))}
        </Tabs>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingSkill ? 'Edit Skill' : 'Add Skill'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Skill Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="React, Node.js, etc."
                />
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value: 'frontend' | 'backend' | 'tools') => 
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frontend">Frontend</SelectItem>
                    <SelectItem value="backend">Backend</SelectItem>
                    <SelectItem value="tools">Tools</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Proficiency Level: {formData.level}%</Label>
                <Slider
                  value={[formData.level]}
                  onValueChange={(value) => setFormData({ ...formData, level: value[0] })}
                  max={100}
                  step={5}
                />
              </div>

              <Button onClick={handleSave} disabled={saving} className="w-full">
                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                {editingSkill ? 'Update Skill' : 'Add Skill'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default SkillsEditor;
