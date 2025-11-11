import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  FileCode2, 
  Server, 
  TrendingUp,
  Clock,
  Award,
  ArrowRight,
} from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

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

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold mb-2" data-testid="text-dashboard-greeting">
          {greeting()}, {user?.firstName || "there"}!
        </h1>
        <p className="text-muted-foreground">
          Welcome back to your automation hub. Here's what's happening today.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card data-testid="card-stat-courses">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">2 in progress</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-templates">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Templates Used</CardTitle>
            <FileCode2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+3 this month</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-servers">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Running Servers</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">All healthy</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-progress">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Learning Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">67%</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" data-testid="card-continue-learning">
          <CardHeader>
            <CardTitle>Continue Learning</CardTitle>
            <CardDescription>Pick up where you left off</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                title: "Advanced n8n Workflows",
                progress: 65,
                lesson: "Lesson 8: Error Handling",
                duration: "12 min",
              },
              {
                title: "API Integration Masterclass",
                progress: 40,
                lesson: "Lesson 5: Authentication",
                duration: "18 min",
              },
            ].map((course, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{course.title}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{course.lesson}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                  </div>
                  <Badge>{course.progress}%</Badge>
                </div>
                <Progress value={course.progress} />
              </div>
            ))}
            <Button className="w-full" variant="outline" asChild data-testid="button-view-all-courses">
              <Link href="/courses">
                View All Courses
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card data-testid="card-recent-achievements">
          <CardHeader>
            <CardTitle>Recent Achievements</CardTitle>
            <CardDescription>Your latest milestones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                title: "First Workflow",
                description: "Created your first automation",
                icon: Award,
              },
              {
                title: "Course Complete",
                description: "Finished Beginner's Guide",
                icon: BookOpen,
              },
              {
                title: "Server Deployed",
                description: "Launched your first server",
                icon: Server,
              },
            ].map((achievement, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <achievement.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{achievement.title}</p>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button variant="outline" className="h-auto py-4" asChild data-testid="button-explore-templates">
          <Link href="/templates">
            <div className="flex flex-col items-center gap-2">
              <FileCode2 className="h-6 w-6" />
              <span>Explore Templates</span>
            </div>
          </Link>
        </Button>
        <Button variant="outline" className="h-auto py-4" asChild data-testid="button-manage-servers">
          <Link href="/servers">
            <div className="flex flex-col items-center gap-2">
              <Server className="h-6 w-6" />
              <span>Manage Servers</span>
            </div>
          </Link>
        </Button>
        <Button variant="outline" className="h-auto py-4" asChild data-testid="button-join-discussion">
          <Link href="/community">
            <div className="flex flex-col items-center gap-2">
              <BookOpen className="h-6 w-6" />
              <span>Join Discussion</span>
            </div>
          </Link>
        </Button>
        <Button variant="outline" className="h-auto py-4" asChild data-testid="button-view-pricing">
          <Link href="/pricing">
            <div className="flex flex-col items-center gap-2">
              <TrendingUp className="h-6 w-6" />
              <span>Upgrade Plan</span>
            </div>
          </Link>
        </Button>
      </div>
    </div>
  );
}
