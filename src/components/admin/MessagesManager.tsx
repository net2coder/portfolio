import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getContactMessages, markMessageAsRead, deleteContactMessage, ContactMessage } from '@/services/contentService';
import { toast } from 'sonner';
import { Loader2, Trash2, Mail, MailOpen, MessageSquare, Inbox, ChevronRight, Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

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
      toast.success('Message deleted', {
        description: 'The message has been permanently removed.',
      });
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
      <div className="flex flex-col items-center justify-center py-16">
        <div className="h-10 w-10 rounded-xl admin-gradient-bg flex items-center justify-center animate-pulse shadow-lg shadow-primary/30">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <p className="text-muted-foreground mt-4 font-medium">Loading messages...</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-primary" />
            Messages
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage contact form submissions
          </p>
        </div>
        {unreadCount > 0 && (
          <Badge className="admin-gradient-bg shadow-md shadow-primary/20 text-sm px-4 py-1.5 rounded-xl">
            {unreadCount} unread
          </Badge>
        )}
      </div>

      {/* Messages Card */}
      <Card className="admin-card overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20">
          <div className="flex items-center gap-2">
            <Inbox className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">Inbox</CardTitle>
              <CardDescription className="mt-0.5">
                {messages.length} message{messages.length !== 1 ? 's' : ''} total
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center px-4">
              <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                <Inbox className="h-7 w-7 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">No messages yet</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                Messages from your contact form will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border/30">
              <AnimatePresence mode="popLayout">
                {messages.map((message, index) => (
                  <motion.div 
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: index * 0.03 }}
                    className={`p-4 cursor-pointer transition-all duration-200 group ${
                      !message.is_read 
                        ? 'bg-primary/5 hover:bg-primary/10' 
                        : 'hover:bg-muted/30'
                    }`}
                    onClick={() => openMessage(message)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 min-w-0 flex-1">
                        <div className={`h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          !message.is_read 
                            ? 'admin-gradient-bg shadow-md shadow-primary/20' 
                            : 'bg-muted'
                        }`}>
                          {message.is_read ? (
                            <MailOpen className="h-5 w-5 text-muted-foreground" />
                          ) : (
                            <Mail className="h-5 w-5 text-primary-foreground" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className={`font-semibold truncate ${!message.is_read ? 'text-primary' : 'text-foreground'}`}>
                              {message.name}
                            </h3>
                            <span className="text-sm text-muted-foreground truncate">{message.email}</span>
                          </div>
                          {message.subject && (
                            <p className="text-sm font-medium mt-1 truncate">{message.subject}</p>
                          )}
                          <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                            {message.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {format(new Date(message.created_at), 'MMM d, yyyy • h:mm a')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(message.id);
                          }}
                          className="h-9 w-9 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Message Detail Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="max-w-2xl rounded-2xl border-border/50 shadow-2xl p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-4 border-b border-border/50 bg-muted/20">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl admin-gradient-bg flex items-center justify-center shadow-md shadow-primary/20">
                <Mail className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <DialogTitle className="text-lg">Message from {selectedMessage?.name}</DialogTitle>
                <p className="text-sm text-muted-foreground mt-1">{selectedMessage?.email}</p>
              </div>
            </div>
          </DialogHeader>
          {selectedMessage && (
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/30 rounded-xl p-4">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Received</span>
                  <p className="font-medium mt-1 text-sm">{format(new Date(selectedMessage.created_at), 'MMMM d, yyyy')}</p>
                  <p className="text-muted-foreground text-sm">{format(new Date(selectedMessage.created_at), 'h:mm a')}</p>
                </div>
                <div className="bg-muted/30 rounded-xl p-4">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status</span>
                  <div className="mt-1">
                    <Badge className={selectedMessage.is_read 
                      ? 'bg-muted text-muted-foreground' 
                      : 'admin-gradient-bg'
                    }>
                      {selectedMessage.is_read ? 'Read' : 'Unread'}
                    </Badge>
                  </div>
                </div>
              </div>
              
              {selectedMessage.subject && (
                <div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Subject</span>
                  <p className="font-semibold mt-1">{selectedMessage.subject}</p>
                </div>
              )}
              
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Message</span>
                <div className="mt-2 p-4 bg-muted/30 rounded-xl">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{selectedMessage.message}</p>
                </div>
              </div>
              
              <div className="flex gap-3 pt-2">
                <Button 
                  asChild 
                  className="flex-1 admin-gradient-bg hover:opacity-90 shadow-md shadow-primary/20 rounded-xl h-11"
                >
                  <a href={`mailto:${selectedMessage.email}`}>
                    <Mail className="h-4 w-4 mr-2" /> Reply via Email
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleDelete(selectedMessage.id)}
                  className="rounded-xl h-11 border-destructive/30 text-destructive hover:bg-destructive/10 hover:border-destructive/50"
                >
                  <Trash2 className="h-4 w-4 mr-2" /> Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default MessagesManager;