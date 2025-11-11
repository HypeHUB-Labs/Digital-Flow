import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { 
  Server, 
  Play, 
  Square, 
  Trash2, 
  Plus,
  Cpu,
  HardDrive,
  Activity,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function Servers() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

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

  const servers = [
    {
      id: "1",
      name: "Production n8n",
      plan: "pro",
      status: "running",
      cpu: 2,
      ram: 4096,
      storage: 50,
      region: "us-east",
      ipAddress: "192.168.1.100",
      cpuUsage: 45,
      ramUsage: 62,
    },
    {
      id: "2",
      name: "Development Server",
      plan: "starter",
      status: "running",
      cpu: 1,
      ram: 2048,
      storage: 20,
      region: "eu-west",
      ipAddress: "192.168.1.101",
      cpuUsage: 23,
      ramUsage: 38,
    },
    {
      id: "3",
      name: "Testing Environment",
      plan: "starter",
      status: "stopped",
      cpu: 1,
      ram: 2048,
      storage: 20,
      region: "us-west",
      ipAddress: "192.168.1.102",
      cpuUsage: 0,
      ramUsage: 0,
    },
  ];

  const plans = [
    {
      name: "Starter",
      value: "starter",
      cpu: 1,
      ram: 2048,
      storage: 20,
      price: 15,
    },
    {
      name: "Pro",
      value: "pro",
      cpu: 2,
      ram: 4096,
      storage: 50,
      price: 35,
    },
    {
      name: "Business",
      value: "business",
      cpu: 4,
      ram: 8192,
      storage: 100,
      price: 75,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "running":
        return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">Running</Badge>;
      case "stopped":
        return <Badge variant="secondary">Stopped</Badge>;
      case "creating":
        return <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20">Creating</Badge>;
      case "error":
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Server Management</h1>
          <p className="text-muted-foreground">
            Deploy and manage your n8n instances
          </p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-server">
              <Plus className="mr-2 h-4 w-4" />
              Create Server
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Server</DialogTitle>
              <DialogDescription>
                Deploy a new n8n server instance
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <Label htmlFor="server-name">Server Name</Label>
                <Input id="server-name" placeholder="My n8n Server" data-testid="input-server-name" />
              </div>
              
              <div>
                <Label>Select Plan</Label>
                <div className="grid gap-4 mt-2">
                  {plans.map((plan) => (
                    <Card key={plan.value} className="cursor-pointer hover-elevate" data-testid={`card-plan-${plan.value}`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{plan.name}</CardTitle>
                          <Badge variant="outline">${plan.price}/mo</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">CPU</p>
                            <p className="font-medium">{plan.cpu} Core{plan.cpu > 1 ? "s" : ""}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">RAM</p>
                            <p className="font-medium">{plan.ram / 1024} GB</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Storage</p>
                            <p className="font-medium">{plan.storage} GB</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="region">Region</Label>
                <Select>
                  <SelectTrigger data-testid="select-server-region">
                    <SelectValue placeholder="Select a region" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us-east">US East</SelectItem>
                    <SelectItem value="us-west">US West</SelectItem>
                    <SelectItem value="eu-west">EU West</SelectItem>
                    <SelectItem value="ap-south">AP South</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button data-testid="button-confirm-create-server">Create Server</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Servers Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {servers.map((server) => (
          <Card key={server.id} data-testid={`card-server-${server.id}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Server className="h-5 w-5" />
                    {server.name}
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {server.region} • {server.ipAddress}
                  </CardDescription>
                </div>
                {getStatusBadge(server.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">CPU</p>
                  <p className="font-medium">{server.cpu} Core{server.cpu > 1 ? "s" : ""}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">RAM</p>
                  <p className="font-medium">{server.ram / 1024} GB</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Storage</p>
                  <p className="font-medium">{server.storage} GB</p>
                </div>
              </div>

              {server.status === "running" && (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <div className="flex items-center gap-2">
                        <Cpu className="h-4 w-4 text-muted-foreground" />
                        <span>CPU Usage</span>
                      </div>
                      <span className="font-medium">{server.cpuUsage}%</span>
                    </div>
                    <Progress value={server.cpuUsage} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <span>RAM Usage</span>
                      </div>
                      <span className="font-medium">{server.ramUsage}%</span>
                    </div>
                    <Progress value={server.ramUsage} />
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex gap-2">
              {server.status === "running" ? (
                <Button variant="outline" size="sm" data-testid={`button-stop-${server.id}`}>
                  <Square className="mr-2 h-4 w-4" />
                  Stop
                </Button>
              ) : (
                <Button variant="outline" size="sm" data-testid={`button-start-${server.id}`}>
                  <Play className="mr-2 h-4 w-4" />
                  Start
                </Button>
              )}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" data-testid={`button-delete-${server.id}`}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Server</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete "{server.name}"? This action cannot be undone
                      and all data will be permanently lost.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                      Delete Server
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
