import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getContactMessages, markMessageAsRead, deleteContactMessage, ContactMessage } from '@/services/contentService';
import { toast } from 'sonner';
import { Loader2, Trash2, Mail, MailOpen, Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { format } from 'date-fns';

const MessagesManager: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    setLoading(true);
    const data = await getContactMessages();
    setMessages(data);
    setLoading(false);
  };

  const handleMarkAsRead = async (id: string) => {
    const success = await markMessageAsRead(id);
    if (success) {
      setMessages(messages.map(m => m.id === id ? { ...m, is_read: true } : m));
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, is_read: true });
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    
    const success = await deleteContactMessage(id);
    if (success) {
      toast.success('Message deleted successfully');
      setMessages(messages.filter(m => m.id !== id));
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } else {
      toast.error('Failed to delete message');
    }
  };

  const openMessage = async (message: ContactMessage) => {
    setSelectedMessage(message);
    if (!message.is_read) {
      handleMarkAsRead(message.id);
    }
  };

  const unreadCount = messages.filter(m => !m.is_read).length;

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
        <div className="flex items-center gap-2">
          <CardTitle>Contact Messages</CardTitle>
          {unreadCount > 0 && (
            <Badge variant="destructive">{unreadCount} unread</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`border rounded-lg p-4 cursor-pointer transition-colors hover:bg-muted/50 ${!message.is_read ? 'border-primary bg-primary/5' : ''}`}
              onClick={() => openMessage(message)}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-start gap-3">
                  {message.is_read ? (
                    <MailOpen className="h-5 w-5 text-muted-foreground mt-1" />
                  ) : (
                    <Mail className="h-5 w-5 text-primary mt-1" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className={`font-medium ${!message.is_read ? 'text-primary' : ''}`}>
                        {message.name}
                      </h3>
                      <span className="text-sm text-muted-foreground">{message.email}</span>
                    </div>
                    {message.subject && (
                      <p className="text-sm font-medium mt-1">{message.subject}</p>
                    )}
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                      {message.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {format(new Date(message.created_at), 'PPpp')}
                    </p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(message.id);
                  }}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          {messages.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No messages yet.</p>
          )}
        </div>

        <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Message from {selectedMessage?.name}</DialogTitle>
            </DialogHeader>
            {selectedMessage && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Email:</span>
                    <p className="font-medium">{selectedMessage.email}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Received:</span>
                    <p className="font-medium">{format(new Date(selectedMessage.created_at), 'PPpp')}</p>
                  </div>
                </div>
                {selectedMessage.subject && (
                  <div>
                    <span className="text-muted-foreground text-sm">Subject:</span>
                    <p className="font-medium">{selectedMessage.subject}</p>
                  </div>
                )}
                <div>
                  <span className="text-muted-foreground text-sm">Message:</span>
                  <p className="mt-1 whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
                <div className="flex gap-2 pt-4 border-t">
                  <Button asChild>
                    <a href={`mailto:${selectedMessage.email}`}>
                      <Mail className="h-4 w-4 mr-2" /> Reply via Email
                    </a>
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={() => handleDelete(selectedMessage.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" /> Delete
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default MessagesManager;
