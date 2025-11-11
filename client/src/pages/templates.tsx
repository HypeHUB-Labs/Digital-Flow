import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
import { Textarea } from "@/components/ui/textarea";
import { 
  FileCode2, 
  Download, 
  Star, 
  Search, 
  Upload,
  Code,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Templates() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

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

  const templates = [
    {
      id: "1",
      title: "Slack to Discord Messenger",
      description: "Forward messages from Slack channels to Discord webhooks in real-time",
      category: "integration",
      price: 0,
      downloads: 1243,
      rating: 4.8,
      status: "approved",
    },
    {
      id: "2",
      title: "Google Sheets Data Sync",
      description: "Automatically sync data between multiple Google Sheets",
      category: "automation",
      price: 1900,
      downloads: 856,
      rating: 4.9,
      status: "approved",
    },
    {
      id: "3",
      title: "Email to CRM Pipeline",
      description: "Parse emails and create CRM entries automatically",
      category: "data-processing",
      price: 2900,
      downloads: 567,
      rating: 4.7,
      status: "approved",
    },
    {
      id: "4",
      title: "Social Media Scheduler",
      description: "Schedule and post content across multiple platforms",
      category: "automation",
      price: 0,
      downloads: 2134,
      rating: 4.6,
      status: "approved",
    },
    {
      id: "5",
      title: "API Monitoring Dashboard",
      description: "Monitor API endpoints and get alerts on failures",
      category: "monitoring",
      price: 3900,
      downloads: 423,
      rating: 4.8,
      status: "approved",
    },
    {
      id: "6",
      title: "Database Backup Automation",
      description: "Automated database backups with compression",
      category: "automation",
      price: 2900,
      downloads: 789,
      rating: 4.9,
      status: "approved",
    },
  ];

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Template Library</h1>
          <p className="text-muted-foreground">
            Download ready-to-use n8n workflows
          </p>
        </div>
        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-upload-template">
              <Upload className="mr-2 h-4 w-4" />
              Upload Template
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload Template</DialogTitle>
              <DialogDescription>
                Share your n8n workflow with the community
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="My Awesome Workflow" data-testid="input-template-title" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what your workflow does..."
                  data-testid="textarea-template-description"
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger data-testid="select-template-category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="automation">Automation</SelectItem>
                    <SelectItem value="integration">Integration</SelectItem>
                    <SelectItem value="data-processing">Data Processing</SelectItem>
                    <SelectItem value="monitoring">Monitoring</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="price">Price (USD cents, 0 for free)</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0"
                  data-testid="input-template-price"
                />
              </div>
              <div>
                <Label htmlFor="file">Workflow JSON File</Label>
                <Input id="file" type="file" accept=".json" data-testid="input-template-file" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
                  Cancel
                </Button>
                <Button data-testid="button-submit-template">Submit for Review</Button>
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
            placeholder="Search templates..."
            className="pl-10"
            data-testid="input-search-templates"
          />
        </div>
        <Tabs defaultValue="all" className="w-full sm:w-auto">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
            <TabsTrigger value="free" data-testid="tab-free">Free</TabsTrigger>
            <TabsTrigger value="premium" data-testid="tab-premium">Premium</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <Card key={template.id} className="flex flex-col hover-elevate" data-testid={`card-template-${template.id}`}>
            <CardHeader>
              <div className="aspect-video rounded-lg bg-muted mb-4 flex items-center justify-center">
                <Code className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge data-testid={`badge-category-${template.id}`}>{template.category}</Badge>
                {template.price === 0 ? (
                  <Badge variant="secondary" data-testid={`badge-price-${template.id}`}>Free</Badge>
                ) : (
                  <Badge variant="outline" data-testid={`badge-price-${template.id}`}>
                    ${(template.price / 100).toFixed(0)}
                  </Badge>
                )}
              </div>
              <CardTitle className="line-clamp-2">{template.title}</CardTitle>
              <CardDescription className="line-clamp-2">
                {template.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span>{template.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="h-4 w-4" />
                  <span>{template.downloads.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" data-testid={`button-download-${template.id}`}>
                <Download className="mr-2 h-4 w-4" />
                {template.price === 0 ? "Download" : "Purchase & Download"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
