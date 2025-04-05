
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

const DownloadableResume: React.FC = () => {
  return (
    <div className="py-8">
      <div className="bg-portfolio-backgroundLight rounded-lg p-8">
        <h3 className="text-xl font-bold text-portfolio-white mb-4">Resume</h3>
        <p className="text-portfolio-slate mb-6">
          Download my resume to learn more about my experience, education, and skills.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            className="flex items-center gap-2 border border-portfolio-primary text-portfolio-primary bg-transparent hover:bg-portfolio-primary/10"
            asChild
          >
            <a href="/resume.pdf" download>
              <Download size={16} />
              Download PDF
            </a>
          </Button>
          
          <Button
            className="flex items-center gap-2"
            asChild
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              View Online
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DownloadableResume;
