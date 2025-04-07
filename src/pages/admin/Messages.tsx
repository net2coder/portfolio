
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquarePlus, 
  Search, 
  Check, 
  Trash2, 
  Star, 
  Clock, 
  UserCircle, 
  Mail, 
  Archive,
  RefreshCw
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  content: string;
  date: string;
  isRead: boolean;
  isStarred: boolean;
  isArchived: boolean;
}

const Messages = () => {
  // Sample message data
  const initialMessages: Message[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      subject: "Collaboration Opportunity",
      content: "I'm impressed with your portfolio and would love to discuss a possible collaboration on an upcoming project. Let me know if you're interested in discussing further details.",
      date: "2025-03-27T10:30:00Z",
      isRead: false,
      isStarred: true,
      isArchived: false
    },
    {
      id: 2,
      name: "Emma Wilson",
      email: "emma@example.com",
      subject: "Job opening at TechCorp",
      content: "We have an opening for a senior role that would be perfect for someone with your skills. Would you be interested in discussing this opportunity?",
      date: "2025-03-25T14:15:00Z",
      isRead: true,
      isStarred: false,
      isArchived: false
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "michael@example.com",
      subject: "Speaking at DevConf 2025",
      content: "We'd like to invite you to speak at our upcoming developer conference based on your expertise and experience. The event will take place in August.",
      date: "2025-03-23T09:45:00Z",
      isRead: true,
      isStarred: true,
      isArchived: false
    },
    {
      id: 4,
      name: "Sarah Johnson",
      email: "sarah@example.com",
      subject: "Question about your Project X",
      content: "I saw your Project X and was wondering what technologies you used for the interactive visualization component. Would you mind sharing some insights?",
      date: "2025-03-20T16:30:00Z",
      isRead: true,
      isStarred: false,
      isArchived: false
    },
    {
      id: 5,
      name: "David Lee",
      email: "david@example.com",
      subject: "UI/UX Feedback Request",
      content: "I'm working on a similar project and would appreciate your feedback on some UI/UX decisions I'm struggling with. Would you have time for a quick call?",
      date: "2025-03-18T11:20:00Z",
      isRead: true,
      isStarred: false,
      isArchived: true
    }
  ];

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [activeTab, setActiveTab] = useState('inbox');
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Filter messages based on search term and active tab
  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'inbox') return matchesSearch && !message.isArchived;
    if (activeTab === 'starred') return matchesSearch && message.isStarred && !message.isArchived;
    if (activeTab === 'archived') return matchesSearch && message.isArchived;
    
    return matchesSearch;
  });

  // Mark message as read
  const markAsRead = (id: number) => {
    setMessages(messages.map(message => 
      message.id === id ? { ...message, isRead: true } : message
    ));
  };

  // Toggle starred status
  const toggleStarred = (id: number) => {
    setMessages(messages.map(message => 
      message.id === id ? { ...message, isStarred: !message.isStarred } : message
    ));
  };

  // Archive message
  const archiveMessage = (id: number) => {
    setMessages(messages.map(message => 
      message.id === id ? { ...message, isArchived: true } : message
    ));
    
    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  // Unarchive message
  const unarchiveMessage = (id: number) => {
    setMessages(messages.map(message => 
      message.id === id ? { ...message, isArchived: false } : message
    ));
  };

  // Delete message
  const deleteMessage = (id: number) => {
    setMessages(messages.filter(message => message.id !== id));
    
    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };
  
  // Simulate refresh
  const refreshMessages = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  // Animation variants
  const containerAnimation = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };
  
  const itemAnimation = {
    hidden: { opacity: 0, y: 10 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };

  const refreshAnimation = {
    rotate: [0, 360],
    transition: {
      duration: 1,
      ease: "linear",
      repeat: Infinity
    }
  };
  
  return (
    <motion.div 
      className="space-y-6"
      variants={containerAnimation}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemAnimation} className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquarePlus size={28} className="text-primary" />
          <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex items-center gap-2"
          onClick={refreshMessages}
        >
          <motion.div
            animate={isRefreshing ? refreshAnimation : {}}
          >
            <RefreshCw size={16} className={isRefreshing ? "text-primary" : ""} />
          </motion.div>
          Refresh
        </Button>
      </motion.div>

      <motion.div variants={itemAnimation}>
        <Tabs defaultValue="inbox" className="w-full" onValueChange={setActiveTab}>
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="inbox" className="flex items-center gap-2">
                Inbox
                <Badge variant="secondary" className="ml-1">
                  {messages.filter(m => !m.isArchived).length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="starred" className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                Starred
              </TabsTrigger>
              <TabsTrigger value="archived" className="flex items-center gap-2">
                <Archive className="h-4 w-4" />
                Archived
              </TabsTrigger>
            </TabsList>
            
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search messages..."
                className="pl-8 border-border/40 w-[200px] md:w-[300px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="border-border/40 col-span-1 overflow-hidden">
              <CardHeader className="bg-muted/30 p-3 border-b border-border/20">
                <CardTitle className="text-sm font-medium">
                  {activeTab === 'inbox' && 'Inbox Messages'}
                  {activeTab === 'starred' && 'Starred Messages'}
                  {activeTab === 'archived' && 'Archived Messages'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 h-[500px] overflow-auto no-scrollbar">
                {filteredMessages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-4">
                    <MessageSquarePlus className="h-10 w-10 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground text-sm">No messages found</p>
                  </div>
                ) : (
                  <motion.div variants={containerAnimation} className="divide-y divide-border/20">
                    {filteredMessages.map((message) => (
                      <motion.div
                        key={message.id}
                        variants={itemAnimation}
                        className={`p-3 cursor-pointer hover:bg-muted/30 transition-colors ${
                          selectedMessage?.id === message.id ? 'bg-muted/50' : ''
                        } ${!message.isRead ? 'border-l-4 border-primary pl-2' : ''}`}
                        onClick={() => {
                          setSelectedMessage(message);
                          if (!message.isRead) markAsRead(message.id);
                        }}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <h3 className={`text-sm font-medium truncate ${!message.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {message.name}
                          </h3>
                          <div className="flex items-center">
                            <span className="text-xs text-muted-foreground">
                              {formatDate(message.date)}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleStarred(message.id);
                              }}
                              className="ml-2 text-muted-foreground hover:text-amber-400"
                            >
                              <Star 
                                className={`h-4 w-4 ${message.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} 
                              />
                            </button>
                          </div>
                        </div>
                        <p className={`text-sm truncate ${!message.isRead ? 'font-medium' : 'text-muted-foreground'}`}>
                          {message.subject}
                        </p>
                        <p className="text-xs text-muted-foreground truncate mt-1">
                          {message.content.substring(0, 60)}...
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border/40 col-span-1 lg:col-span-2 min-h-[500px]">
              {selectedMessage ? (
                <>
                  <CardHeader className="bg-muted/30 border-b border-border/20 p-4 flex-row justify-between items-start space-y-0">
                    <div>
                      <CardTitle>{selectedMessage.subject}</CardTitle>
                      <CardDescription className="mt-1">
                        From {selectedMessage.name} &lt;{selectedMessage.email}&gt;
                      </CardDescription>
                    </div>
                    <div className="flex gap-1">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-amber-400 hover:bg-amber-400/10"
                              onClick={() => toggleStarred(selectedMessage.id)}
                            >
                              <Star className={`h-4 w-4 ${selectedMessage.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            {selectedMessage.isStarred ? 'Remove from starred' : 'Add to starred'}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10"
                              onClick={() => selectedMessage.isArchived ? unarchiveMessage(selectedMessage.id) : archiveMessage(selectedMessage.id)}
                            >
                              <Archive className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            {selectedMessage.isArchived ? 'Unarchive' : 'Archive'}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
                              onClick={() => deleteMessage(selectedMessage.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            Delete message
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                        {selectedMessage.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{selectedMessage.name}</span>
                          <span className="text-xs text-muted-foreground">
                            <Clock className="inline h-3 w-3 mr-1" />
                            {formatDate(selectedMessage.date)}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {selectedMessage.email}
                        </div>
                      </div>
                    </div>
                    
                    <Separator className="mb-4" />
                    
                    <div className="text-sm space-y-4">
                      <p>{selectedMessage.content}</p>
                      <p>Looking forward to hearing from you.</p>
                      <p>Best regards,<br />{selectedMessage.name}</p>
                    </div>
                    
                    <div className="mt-6">
                      <Button className="mr-2">
                        <Mail className="mr-2 h-4 w-4" />
                        Reply
                      </Button>
                      <Button variant="outline">
                        Forward
                      </Button>
                    </div>
                  </CardContent>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <div className="h-16 w-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                    <MessageSquarePlus className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium">No message selected</h3>
                  <p className="text-muted-foreground text-sm mt-1 max-w-md">
                    Select a message from the list to view its contents here
                  </p>
                </div>
              )}
            </Card>
          </div>
        </Tabs>
      </motion.div>
    </motion.div>
  );
};

export default Messages;
