import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { getSiteContent, updateSiteContent, HeroContent } from '@/services/contentService';
import { toast } from 'sonner';
import { Loader2, Save } from 'lucide-react';

const HeroEditor: React.FC = () => {
  const [content, setContent] = useState<HeroContent>({
    greeting: '',
    name: '',
    tagline: '',
    description: '',
    cta_text: '',
    avatar_url: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const data = await getSiteContent<HeroContent>('hero');
    if (data) {
      setContent(data);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const success = await updateSiteContent('hero', content);
    if (success) {
      toast.success('Hero section updated successfully');
    } else {
      toast.error('Failed to update hero section');
    }
    setSaving(false);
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
        <CardTitle>Hero Section</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="greeting">Greeting</Label>
            <Input
              id="greeting"
              value={content.greeting}
              onChange={(e) => setContent({ ...content, greeting: e.target.value })}
              placeholder="Hi, my name is"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={content.name}
              onChange={(e) => setContent({ ...content, name: e.target.value })}
              placeholder="Your Name"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tagline">Tagline</Label>
          <Input
            id="tagline"
            value={content.tagline}
            onChange={(e) => setContent({ ...content, tagline: e.target.value })}
            placeholder="I build things for the web."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={content.description}
            onChange={(e) => setContent({ ...content, description: e.target.value })}
            placeholder="A short description about yourself"
            rows={3}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="cta_text">Button Text</Label>
            <Input
              id="cta_text"
              value={content.cta_text}
              onChange={(e) => setContent({ ...content, cta_text: e.target.value })}
              placeholder="Check out my work!"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="avatar_url">Avatar URL</Label>
            <Input
              id="avatar_url"
              value={content.avatar_url}
              onChange={(e) => setContent({ ...content, avatar_url: e.target.value })}
              placeholder="https://..."
            />
          </div>
        </div>

        <Button onClick={handleSave} disabled={saving} className="w-full md:w-auto">
          {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
};

export default HeroEditor;
