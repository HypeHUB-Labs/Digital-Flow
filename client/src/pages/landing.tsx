import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  BookOpen, 
  FileCode2, 
  Server, 
  Users, 
  Zap,
  CheckCircle,
  Star,
  TrendingUp,
} from "lucide-react";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">D</span>
            </div>
            <span className="text-xl font-bold">DigitalFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button
              variant="ghost"
              asChild
              data-testid="button-login"
            >
              <Link href="/login">Log In</Link>
            </Button>
            <Button
              asChild
              data-testid="button-get-started"
            >
              <Link href="/register">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4" data-testid="badge-tagline">
                The All-in-One Automation Platform
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Automate. Learn. Deploy.
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Master n8n automation with our comprehensive learning platform, download
                ready-to-use templates, and deploy your workflows on managed servers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  asChild
                  data-testid="button-hero-get-started"
                >
                  <Link href="/register">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild data-testid="button-view-pricing">
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Free courses</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Premium templates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Managed hosting</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border flex items-center justify-center">
                <Zap className="h-32 w-32 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything You Need for Automation Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From learning to deployment, DigitalFlow provides all the tools you need
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate" data-testid="card-feature-lms">
              <CardHeader>
                <BookOpen className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Learning Portal</CardTitle>
                <CardDescription>
                  Master automation with structured courses, video lessons, and hands-on projects
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate" data-testid="card-feature-templates">
              <CardHeader>
                <FileCode2 className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Template Library</CardTitle>
                <CardDescription>
                  Download and share n8n workflow templates to speed up your automation
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate" data-testid="card-feature-servers">
              <CardHeader>
                <Server className="h-10 w-10 text-primary mb-4" />
                <CardTitle>VPS Management</CardTitle>
                <CardDescription>
                  Deploy and manage n8n servers with one-click provisioning and scaling
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate" data-testid="card-feature-community">
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Community Forum</CardTitle>
                <CardDescription>
                  Connect with automation experts, share ideas, and get help when needed
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="card-stat-courses">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">50+</CardTitle>
                <CardDescription className="text-lg">Expert Courses</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center" data-testid="card-stat-templates">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">200+</CardTitle>
                <CardDescription className="text-lg">Ready Templates</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center" data-testid="card-stat-users">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary">1,000+</CardTitle>
                <CardDescription className="text-lg">Active Users</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Loved by Automation Experts
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Chen",
                role: "Automation Consultant",
                content: "DigitalFlow transformed how I learn and deploy automation. The courses are top-notch!",
              },
              {
                name: "Michael Rodriguez",
                role: "DevOps Engineer",
                content: "The template marketplace saved me countless hours. Highly recommended!",
                
              },
              {
                name: "Emma Thompson",
                role: "Business Analyst",
                content: "Managing my n8n servers has never been easier. Great platform!",
              },
            ].map((testimonial, index) => (
              <Card key={index} data-testid={`card-testimonial-${index}`}>
                <CardHeader>
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <CardDescription className="text-base">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardHeader className="text-center py-12">
              <CardTitle className="text-3xl lg:text-4xl mb-4">
                Ready to Automate Your Workflow?
              </CardTitle>
              <CardDescription className="text-lg text-primary-foreground/80 mb-8">
                Join thousands of users who are already automating smarter with DigitalFlow
              </CardDescription>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                  data-testid="button-cta-get-started"
                >
                  <Link href="/register">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">D</span>
                </div>
                <span className="text-xl font-bold">DigitalFlow</span>
              </div>
              <p className="text-sm text-muted-foreground">
                The complete platform for n8n automation mastery
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/pricing">Pricing</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/faq">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Documentation</li>
                <li>Blog</li>
                <li>Tutorials</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2025 DigitalFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
