import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { getExperiences, createExperience, updateExperience, deleteExperience, Experience } from '@/services/contentService';
import { toast } from 'sonner';
import { Loader2, Save, Plus, Trash2, Edit, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const ExperienceEditor: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const emptyExperience: Omit<Experience, 'id'> = {
    company: '',
    title: '',
    date_range: '',
    location: '',
    responsibilities: [''],
    technologies: [''],
    sort_order: 0
  };

  const [formData, setFormData] = useState<Omit<Experience, 'id'>>(emptyExperience);

  useEffect(() => {
    loadExperiences();
  }, []);

  const loadExperiences = async () => {
    setLoading(true);
    const data = await getExperiences();
    setExperiences(data);
    setLoading(false);
  };

  const handleSave = async () => {
    if (!formData.company || !formData.title || !formData.date_range) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSaving(true);
    const cleanedResponsibilities = formData.responsibilities.filter(r => r.trim() !== '');
    const cleanedTechnologies = formData.technologies.filter(t => t.trim() !== '');

    if (editingExp) {
      const success = await updateExperience(editingExp.id, { ...formData, responsibilities: cleanedResponsibilities, technologies: cleanedTechnologies });
      if (success) {
        toast.success('Experience updated successfully');
        loadExperiences();
      } else {
        toast.error('Failed to update experience');
      }
    } else {
      const newExp = await createExperience({ ...formData, responsibilities: cleanedResponsibilities, technologies: cleanedTechnologies, sort_order: experiences.length + 1 });
      if (newExp) {
        toast.success('Experience added successfully');
        loadExperiences();
      } else {
        toast.error('Failed to add experience');
      }
    }
    setSaving(false);
    setIsDialogOpen(false);
    setEditingExp(null);
    setFormData(emptyExperience);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this experience?')) return;
    
    const success = await deleteExperience(id);
    if (success) {
      toast.success('Experience deleted successfully');
      loadExperiences();
    } else {
      toast.error('Failed to delete experience');
    }
  };

  const openEditDialog = (exp: Experience) => {
    setEditingExp(exp);
    setFormData({
      company: exp.company,
      title: exp.title,
      date_range: exp.date_range,
      location: exp.location || '',
      responsibilities: exp.responsibilities.length > 0 ? exp.responsibilities : [''],
      technologies: exp.technologies?.length > 0 ? exp.technologies : [''],
      sort_order: exp.sort_order
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingExp(null);
    setFormData(emptyExperience);
    setIsDialogOpen(true);
  };

  const addResponsibility = () => {
    setFormData({ ...formData, responsibilities: [...formData.responsibilities, ''] });
  };

  const updateResponsibility = (index: number, value: string) => {
    const newResponsibilities = [...formData.responsibilities];
    newResponsibilities[index] = value;
    setFormData({ ...formData, responsibilities: newResponsibilities });
  };

  const removeResponsibility = (index: number) => {
    const newResponsibilities = formData.responsibilities.filter((_, i) => i !== index);
    setFormData({ ...formData, responsibilities: newResponsibilities.length > 0 ? newResponsibilities : [''] });
  };

  const addTechnology = () => {
    setFormData({ ...formData, technologies: [...formData.technologies, ''] });
  };

  const updateTechnology = (index: number, value: string) => {
    const newTechnologies = [...formData.technologies];
    newTechnologies[index] = value;
    setFormData({ ...formData, technologies: newTechnologies });
  };

  const removeTechnology = (index: number) => {
    const newTechnologies = formData.technologies.filter((_, i) => i !== index);
    setFormData({ ...formData, technologies: newTechnologies.length > 0 ? newTechnologies : [''] });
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
        <CardTitle>Work Experience</CardTitle>
        <Button onClick={openCreateDialog}>
          <Plus className="h-4 w-4 mr-2" /> Add Experience
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div key={exp.id} className="border rounded-lg p-4 flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{exp.title}</h3>
                <p className="text-muted-foreground">{exp.company}</p>
                <p className="text-sm text-muted-foreground">{exp.date_range}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => openEditDialog(exp)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(exp.id)} className="text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          {experiences.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No experiences added yet.</p>
          )}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingExp ? 'Edit Experience' : 'Add Experience'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Company *</Label>
                  <Input
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Company Name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Job Title *</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Senior Developer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date Range *</Label>
                  <Input
                    value={formData.date_range}
                    onChange={(e) => setFormData({ ...formData, date_range: e.target.value })}
                    placeholder="January 2021 - Present"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Remote, New Delhi, etc."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Responsibilities</Label>
                  <Button variant="outline" size="sm" onClick={addResponsibility}>
                    <Plus className="h-4 w-4 mr-1" /> Add
                  </Button>
                </div>
                {formData.responsibilities.map((resp, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={resp}
                      onChange={(e) => updateResponsibility(index, e.target.value)}
                      placeholder={`Responsibility ${index + 1}`}
                      className="flex-1"
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeResponsibility(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Technologies</Label>
                  <Button variant="outline" size="sm" onClick={addTechnology}>
                    <Plus className="h-4 w-4 mr-1" /> Add
                  </Button>
                </div>
                {formData.technologies.map((tech, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={tech}
                      onChange={(e) => updateTechnology(index, e.target.value)}
                      placeholder={`Technology ${index + 1}`}
                      className="flex-1"
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeTechnology(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <Button onClick={handleSave} disabled={saving} className="w-full">
                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                {editingExp ? 'Update Experience' : 'Add Experience'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default ExperienceEditor;
