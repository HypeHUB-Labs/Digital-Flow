import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link } from "wouter";
import { Target, Users, Zap, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">D</span>
              </div>
              <span className="text-xl font-bold">DigitalFlow</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button
              variant="ghost"
              onClick={() => (window.location.href = "/api/login")}
              data-testid="button-login"
            >
              Log In
            </Button>
          </div>
        </div>
      </header>

      <div className="py-20">
        <div className="container max-w-4xl mx-auto px-4 space-y-16">
          {/* Hero */}
          <div className="text-center">
            <Badge className="mb-4">About Us</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Empowering Automation Excellence
            </h1>
            <p className="text-xl text-muted-foreground">
              DigitalFlow is the complete platform for n8n automation enthusiasts,
              from beginners to experts. We're on a mission to make workflow automation
              accessible to everyone.
            </p>
          </div>

          {/* Mission */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card data-testid="card-mission">
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Our Mission</CardTitle>
                <CardDescription>
                  To democratize automation by providing world-class education,
                  resources, and infrastructure for the n8n community.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card data-testid="card-vision">
              <CardHeader>
                <Zap className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Our Vision</CardTitle>
                <CardDescription>
                  A world where anyone can build powerful automations without
                  barriers, creating more time for what matters most.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card data-testid="card-community">
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Community First</CardTitle>
                <CardDescription>
                  We believe in the power of community. Share knowledge, help
                  others, and grow together in the automation journey.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card data-testid="card-trust">
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Trust & Security</CardTitle>
                <CardDescription>
                  Your data and workflows are secure with enterprise-grade
                  infrastructure and best-in-class security practices.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Story */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Our Story</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p className="text-muted-foreground">
                DigitalFlow was born from a simple observation: while n8n is an
                incredibly powerful automation tool, there was a gap in structured
                learning resources, template sharing, and managed hosting solutions.
              </p>
              <p className="text-muted-foreground">
                We started with a vision to create an all-in-one platform where
                automation enthusiasts could learn, share, and deploy their workflows
                with ease. Today, we serve thousands of users worldwide, from freelancers
                to enterprise teams.
              </p>
              <p className="text-muted-foreground">
                Our platform continues to evolve based on community feedback, ensuring
                we're always building what our users need most.
              </p>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-6">
              Join thousands of automation experts on DigitalFlow today
            </p>
            <Button
              size="lg"
              onClick={() => (window.location.href = "/api/login")}
              data-testid="button-get-started"
            >
              Get Started Free
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
