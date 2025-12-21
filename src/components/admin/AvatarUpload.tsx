import React, { useState, useRef, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { uploadAvatar } from '@/services/sidebarService';
import { toast } from 'sonner';
import { Loader2, Upload, User, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import { motion } from 'framer-motion';

interface AvatarUploadProps {
  currentAvatarUrl?: string;
  onAvatarChange: (url: string) => void;
}

const AvatarUpload: React.FC<AvatarUploadProps> = ({ currentAvatarUrl, onAvatarChange }) => {
  const [uploading, setUploading] = useState(false);
  const [cropDialogOpen, setCropDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5MB');
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setZoom(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
    setCropDialogOpen(true);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  }, [isDragging, dragStart]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const cropAndUpload = async () => {
    if (!selectedFile || !imageRef.current || !canvasRef.current) return;

    setUploading(true);

    try {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get canvas context');

      const img = imageRef.current;
      const size = 400; // Output size
      canvas.width = size;
      canvas.height = size;

      // Clear canvas
      ctx.clearRect(0, 0, size, size);

      // Save context state
      ctx.save();

      // Move to center
      ctx.translate(size / 2, size / 2);

      // Rotate
      ctx.rotate((rotation * Math.PI) / 180);

      // Scale
      ctx.scale(zoom, zoom);

      // Draw image centered with position offset
      const imgSize = Math.min(img.width, img.height);
      const scale = size / imgSize;
      const offsetX = (position.x / zoom) * scale;
      const offsetY = (position.y / zoom) * scale;
      
      ctx.drawImage(
        img,
        -img.width / 2 + offsetX,
        -img.height / 2 + offsetY,
        img.width,
        img.height
      );

      // Restore context
      ctx.restore();

      // Convert canvas to blob
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to create blob'));
        }, 'image/jpeg', 0.9);
      });

      // Create file from blob
      const croppedFile = new File([blob], 'avatar.jpg', { type: 'image/jpeg' });

      // Upload
      const url = await uploadAvatar(croppedFile);
      if (url) {
        toast.success('Avatar uploaded successfully');
        onAvatarChange(url);
        setCropDialogOpen(false);
      } else {
        toast.error('Failed to upload avatar');
      }
    } catch (error) {
      console.error('Error cropping/uploading:', error);
      toast.error('Failed to process image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Card className="border-border/40 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Admin Avatar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative">
              {currentAvatarUrl ? (
                <img
                  src={currentAvatarUrl}
                  alt="Admin avatar"
                  className="h-24 w-24 rounded-full object-cover border-2 border-border"
                />
              ) : (
                <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center border-2 border-border">
                  <User className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="space-y-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="avatar-upload"
              />
              <label htmlFor="avatar-upload">
                <Button variant="outline" className="gap-2 cursor-pointer" asChild>
                  <span>
                    <Upload className="h-4 w-4" />
                    Upload Avatar
                  </span>
                </Button>
              </label>
              <p className="text-sm text-muted-foreground">
                Square images work best. Max 5MB.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={cropDialogOpen} onOpenChange={setCropDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Crop Avatar (1:1)</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div 
              className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden cursor-move"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {previewUrl && (
                <motion.img
                  ref={imageRef}
                  src={previewUrl}
                  alt="Preview"
                  className="absolute inset-0 m-auto max-w-none"
                  style={{
                    transform: `translate(${position.x}px, ${position.y}px) scale(${zoom}) rotate(${rotation}deg)`,
                    transformOrigin: 'center center',
                  }}
                  draggable={false}
                  onLoad={(e) => { imageRef.current = e.currentTarget; }}
                />
              )}
              {/* Circular crop guide */}
              <div className="absolute inset-4 border-2 border-dashed border-white/50 rounded-full pointer-events-none" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <ZoomOut className="h-4 w-4 text-muted-foreground" />
                <Slider
                  value={[zoom]}
                  onValueChange={([value]) => setZoom(value)}
                  min={0.5}
                  max={3}
                  step={0.1}
                  className="flex-1"
                />
                <ZoomIn className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-4">
                <RotateCw className="h-4 w-4 text-muted-foreground" />
                <Slider
                  value={[rotation]}
                  onValueChange={([value]) => setRotation(value)}
                  min={0}
                  max={360}
                  step={1}
                  className="flex-1"
                />
                <span className="text-sm text-muted-foreground w-12">{rotation}°</span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setCropDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={cropAndUpload} disabled={uploading}>
                {uploading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Save Avatar
              </Button>
            </div>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AvatarUpload;
