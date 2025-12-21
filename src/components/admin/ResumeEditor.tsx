import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getResumeInfo, uploadResume, deleteResume, ResumeInfo } from '@/services/sidebarService';
import { toast } from 'sonner';
import { Loader2, Upload, Trash2, FileText, Download, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const ResumeEditor: React.FC = () => {
  const [resumeInfo, setResumeInfo] = useState<ResumeInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    loadResumeInfo();
  }, []);

  const loadResumeInfo = async () => {
    setLoading(true);
    const data = await getResumeInfo();
    setResumeInfo(data);
    setLoading(false);
  };

  const handleFileUpload = async (file: File) => {
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Please upload a PDF or Word document');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setUploading(true);
    const url = await uploadResume(file);
    
    if (url) {
      toast.success('Resume uploaded successfully');
      loadResumeInfo();
    } else {
      toast.error('Failed to upload resume');
    }
    
    setUploading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete the resume?')) return;
    
    setDeleting(true);
    const success = await deleteResume();
    
    if (success) {
      toast.success('Resume deleted successfully');
      loadResumeInfo();
    } else {
      toast.error('Failed to delete resume');
    }
    
    setDeleting(false);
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
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Resume Management
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {resumeInfo?.file_url ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border rounded-lg p-6 bg-muted/30"
          >
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{resumeInfo.file_name || 'Resume'}</h4>
                {resumeInfo.uploaded_at && (
                  <p className="text-sm text-muted-foreground">
                    Uploaded on {format(new Date(resumeInfo.uploaded_at), 'PPP')}
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
              <Button variant="outline" size="sm" asChild>
                <a href={resumeInfo.file_url} target="_blank" rel="noopener noreferrer" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  View
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href={resumeInfo.file_url} download className="gap-2">
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </Button>
              <Button variant="destructive" size="sm" onClick={handleDelete} disabled={deleting} className="gap-2">
                {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                Delete
              </Button>
            </div>
          </motion.div>
        ) : null}

        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragOver ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-primary/60'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleInputChange}
            className="hidden"
            id="resume-upload"
            disabled={uploading}
          />
          <label htmlFor="resume-upload" className="cursor-pointer">
            <div className="flex flex-col items-center gap-4">
              {uploading ? (
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              ) : (
                <Upload className="h-12 w-12 text-muted-foreground" />
              )}
              <div>
                <p className="font-medium">
                  {uploading ? 'Uploading...' : resumeInfo?.file_url ? 'Upload New Resume' : 'Upload Resume'}
                </p>
                <p className="text-sm text-muted-foreground">
                  Drag and drop or click to browse. PDF or Word, max 10MB
                </p>
              </div>
            </div>
          </label>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResumeEditor;
