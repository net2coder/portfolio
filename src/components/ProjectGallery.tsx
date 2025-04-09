
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Project } from '@/models/Project';

interface ProjectGalleryProps {
  project: Project;
}

const ProjectGallery: React.FC<ProjectGalleryProps> = ({ project }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = project.galleryImages || [];
  
  // Always include the main image at the start if it exists
  const allImages = project.image 
    ? [project.image, ...(images.filter(img => img !== project.image))] 
    : images;
    
  const handlePrev = () => {
    setCurrentImage((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImage((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  if (!allImages.length) return null;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-video">
        <Dialog>
          <DialogTrigger asChild>
            <div className="relative cursor-pointer group">
              <img
                src={allImages[currentImage]}
                alt={`${project.title} - Image ${currentImage + 1}`}
                className="object-cover w-full h-full"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300" size={32} />
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-3xl p-0 bg-transparent border-0">
            <img
              src={allImages[currentImage]}
              alt={`${project.title} - Image ${currentImage + 1} (Full Size)`}
              className="w-full h-auto max-h-[80vh] object-contain bg-black"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/placeholder.svg";
              }}
            />
          </DialogContent>
        </Dialog>

        {allImages.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 rounded-full"
              onClick={handlePrev}
            >
              <ChevronLeft size={18} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 rounded-full"
              onClick={handleNext}
            >
              <ChevronRight size={18} />
            </Button>
          </>
        )}
      </div>
      
      {allImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {allImages.map((image, index) => (
            <button
              key={index}
              className={cn(
                "flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2",
                currentImage === index ? "border-portfolio-primary" : "border-transparent"
              )}
              onClick={() => setCurrentImage(index)}
            >
              <img
                src={image}
                alt={`${project.title} thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectGallery;
