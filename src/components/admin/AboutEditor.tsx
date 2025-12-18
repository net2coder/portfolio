import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { getSiteContent, updateSiteContent, AboutContent } from '@/services/contentService';
import { toast } from 'sonner';
import { Loader2, Save, Plus, Trash2 } from 'lucide-react';

const AboutEditor: React.FC = () => {
  const [content, setContent] = useState<AboutContent>({
    title: '',
    paragraphs: [],
    image_url: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const data = await getSiteContent<AboutContent>('about');
    if (data) {
      setContent(data);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const success = await updateSiteContent('about', content);
    if (success) {
      toast.success('About section updated successfully');
    } else {
      toast.error('Failed to update about section');
    }
    setSaving(false);
  };

  const addParagraph = () => {
    setContent({ ...content, paragraphs: [...content.paragraphs, ''] });
  };

  const updateParagraph = (index: number, value: string) => {
    const newParagraphs = [...content.paragraphs];
    newParagraphs[index] = value;
    setContent({ ...content, paragraphs: newParagraphs });
  };

  const removeParagraph = (index: number) => {
    const newParagraphs = content.paragraphs.filter((_, i) => i !== index);
    setContent({ ...content, paragraphs: newParagraphs });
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
      <CardHeader>
        <CardTitle>About Section</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="about_title">Section Title</Label>
          <Input
            id="about_title"
            value={content.title}
            onChange={(e) => setContent({ ...content, title: e.target.value })}
            placeholder="About Me"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="image_url">Profile Image URL</Label>
          <Input
            id="image_url"
            value={content.image_url}
            onChange={(e) => setContent({ ...content, image_url: e.target.value })}
            placeholder="https://..."
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Paragraphs</Label>
            <Button variant="outline" size="sm" onClick={addParagraph}>
              <Plus className="h-4 w-4 mr-1" /> Add Paragraph
            </Button>
          </div>
          {content.paragraphs.map((paragraph, index) => (
            <div key={index} className="flex gap-2">
              <Textarea
                value={paragraph}
                onChange={(e) => updateParagraph(index, e.target.value)}
                placeholder={`Paragraph ${index + 1}`}
                rows={3}
                className="flex-1"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeParagraph(index)}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <Button onClick={handleSave} disabled={saving} className="w-full md:w-auto">
          {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
};

export default AboutEditor;
