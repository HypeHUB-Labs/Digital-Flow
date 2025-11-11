import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Clock, Star, Search, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Courses() {
  const { isAuthenticated, isLoading } = useAuth();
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

  const courses = [
    {
      id: "1",
      title: "n8n Fundamentals",
      slug: "n8n-fundamentals",
      description: "Learn the basics of automation with n8n from scratch",
      thumbnail: null,
      price: 0,
      level: "beginner",
      duration: 240,
      lessons: 12,
      students: 1234,
      rating: 4.8,
    },
    {
      id: "2",
      title: "Advanced Workflow Patterns",
      slug: "advanced-workflow-patterns",
      description: "Master complex automation patterns and best practices",
      thumbnail: null,
      price: 4900,
      level: "advanced",
      duration: 360,
      lessons: 18,
      students: 567,
      rating: 4.9,
    },
    {
      id: "3",
      title: "API Integration Masterclass",
      slug: "api-integration-masterclass",
      description: "Connect any API and build powerful integrations",
      thumbnail: null,
      price: 3900,
      level: "intermediate",
      duration: 300,
      lessons: 15,
      students: 890,
      rating: 4.7,
    },
    {
      id: "4",
      title: "Data Transformation Techniques",
      slug: "data-transformation-techniques",
      description: "Process and transform data like a pro",
      thumbnail: null,
      price: 2900,
      level: "intermediate",
      duration: 180,
      lessons: 10,
      students: 654,
      rating: 4.6,
    },
    {
      id: "5",
      title: "Error Handling & Debugging",
      slug: "error-handling-debugging",
      description: "Build robust workflows that handle errors gracefully",
      thumbnail: null,
      price: 0,
      level: "beginner",
      duration: 120,
      lessons: 8,
      students: 987,
      rating: 4.5,
    },
    {
      id: "6",
      title: "Production-Ready Workflows",
      slug: "production-ready-workflows",
      description: "Deploy and monitor workflows in production environments",
      thumbnail: null,
      price: 5900,
      level: "advanced",
      duration: 420,
      lessons: 20,
      students: 432,
      rating: 4.9,
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20";
      case "intermediate":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20";
      case "advanced":
        return "bg-red-500/10 text-red-500 hover:bg-red-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Course Library</h1>
        <p className="text-muted-foreground">
          Master automation with expert-led courses
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            className="pl-10"
            data-testid="input-search-courses"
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

      {/* Courses Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="flex flex-col hover-elevate" data-testid={`card-course-${course.id}`}>
            <CardHeader>
              <div className="aspect-video rounded-lg bg-muted mb-4 flex items-center justify-center">
                <BookOpen className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className={getLevelColor(course.level)} data-testid={`badge-level-${course.id}`}>
                  {course.level}
                </Badge>
                {course.price === 0 ? (
                  <Badge variant="secondary" data-testid={`badge-price-${course.id}`}>Free</Badge>
                ) : (
                  <Badge variant="outline" data-testid={`badge-price-${course.id}`}>${(course.price / 100).toFixed(0)}</Badge>
                )}
              </div>
              <CardTitle className="line-clamp-2">{course.title}</CardTitle>
              <CardDescription className="line-clamp-2">
                {course.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{Math.floor(course.duration / 60)}h {course.duration % 60}m</span>
                  <span>•</span>
                  <span>{course.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span>{course.rating}</span>
                  <span>•</span>
                  <span>{course.students.toLocaleString()} students</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild data-testid={`button-view-course-${course.id}`}>
                <Link href={`/course/${course.slug}`}>View Course</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
