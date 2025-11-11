import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MessageSquare, 
  Plus, 
  Eye, 
  MessageCircle,
  Pin,
  Lock,
  TrendingUp,
  Search,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "wouter";

export default function Community() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [createThreadDialogOpen, setCreateThreadDialogOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || !isAuthenticated) {
    return null;
  }

  const threads = [
    {
      id: "1",
      title: "How to handle large datasets in n8n?",
      content: "I'm processing thousands of rows and running into memory issues...",
      category: "help",
      author: {
        name: "John Doe",
        avatar: null,
      },
      views: 234,
      replies: 12,
      isPinned: true,
      isLocked: false,
      createdAt: "2 hours ago",
    },
    {
      id: "2",
      title: "My automation workflow for client onboarding",
      content: "Wanted to share my complete workflow that saves me 10 hours per week...",
      category: "showcase",
      author: {
        name: "Sarah Chen",
        avatar: null,
      },
      views: 567,
      replies: 28,
      isPinned: false,
      isLocked: false,
      createdAt: "5 hours ago",
    },
    {
      id: "3",
      title: "Feature Request: Conditional error handling",
      content: "Would be great to have different error handlers based on error type...",
      category: "feature-request",
      author: {
        name: "Mike Johnson",
        avatar: null,
      },
      views: 123,
      replies: 8,
      isPinned: false,
      isLocked: false,
      createdAt: "1 day ago",
    },
    {
      id: "4",
      title: "Weekly automation tips and tricks",
      content: "Share your best n8n tips from this week!",
      category: "general",
      author: {
        name: "Emma Wilson",
        avatar: null,
      },
      views: 892,
      replies: 45,
      isPinned: true,
      isLocked: false,
      createdAt: "2 days ago",
    },
    {
      id: "5",
      title: "Webhook security best practices?",
      content: "What's the best way to secure webhook endpoints?",
      category: "help",
      author: {
        name: "Alex Brown",
        avatar: null,
      },
      views: 156,
      replies: 6,
      isPinned: false,
      isLocked: false,
      createdAt: "3 days ago",
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "general":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20";
      case "help":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20";
      case "showcase":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20";
      case "feature-request":
        return "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Community Forum</h1>
          <p className="text-muted-foreground">
            Connect with automation experts
          </p>
        </div>
        <Dialog open={createThreadDialogOpen} onOpenChange={setCreateThreadDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-thread">
              <Plus className="mr-2 h-4 w-4" />
              New Thread
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Thread</DialogTitle>
              <DialogDescription>
                Start a discussion with the community
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="thread-title">Title</Label>
                <Input id="thread-title" placeholder="What's your question or topic?" data-testid="input-thread-title" />
              </div>
              <div>
                <Label htmlFor="thread-category">Category</Label>
                <Select>
                  <SelectTrigger data-testid="select-thread-category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Discussion</SelectItem>
                    <SelectItem value="help">Help & Support</SelectItem>
                    <SelectItem value="showcase">Showcase</SelectItem>
                    <SelectItem value="feature-request">Feature Request</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="thread-content">Content</Label>
                <Textarea
                  id="thread-content"
                  placeholder="Describe your question or share your thoughts..."
                  className="min-h-[150px]"
                  data-testid="textarea-thread-content"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setCreateThreadDialogOpen(false)}>
                  Cancel
                </Button>
                <Button data-testid="button-submit-thread">Create Thread</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search discussions..."
            className="pl-10"
            data-testid="input-search-threads"
          />
        </div>
        <Tabs defaultValue="all" className="w-full sm:w-auto">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
            <TabsTrigger value="trending" data-testid="tab-trending">Trending</TabsTrigger>
            <TabsTrigger value="unanswered" data-testid="tab-unanswered">Unanswered</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Threads List */}
      <div className="space-y-4">
        {threads.map((thread) => (
          <Card key={thread.id} className="hover-elevate cursor-pointer" data-testid={`card-thread-${thread.id}`}>
            <CardHeader>
              <div className="flex items-start gap-4">
                <Avatar className="flex-shrink-0">
                  <AvatarImage src={thread.author.avatar || undefined} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {thread.author.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start gap-2 flex-wrap">
                    {thread.isPinned && (
                      <Pin className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                    )}
                    {thread.isLocked && (
                      <Lock className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-1" />
                    )}
                    <CardTitle className="text-lg flex-1">{thread.title}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className={getCategoryColor(thread.category)} data-testid={`badge-category-${thread.id}`}>
                      {thread.category.replace("-", " ")}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      by {thread.author.name} • {thread.createdAt}
                    </span>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {thread.content}
                  </CardDescription>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{thread.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{thread.replies} replies</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
