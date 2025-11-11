import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What is DigitalFlow?",
          a: "DigitalFlow is an all-in-one platform for n8n automation that combines learning resources, template marketplace, and managed server hosting. We help you master automation from beginner to expert level.",
        },
        {
          q: "Is DigitalFlow free to use?",
          a: "Yes! We offer a free tier that includes access to free courses, templates, and community features. You can upgrade to Pro or Business plans for premium features and more servers.",
        },
        {
          q: "Do I need to know coding to use DigitalFlow?",
          a: "Not at all! n8n is a no-code/low-code platform, and our courses are designed for all skill levels. We teach you everything from the basics to advanced automation patterns.",
        },
      ],
    },
    {
      category: "Courses",
      questions: [
        {
          q: "How do the courses work?",
          a: "Our courses consist of video lessons, written content, and hands-on exercises. You can learn at your own pace, track your progress, and earn certificates upon completion.",
        },
        {
          q: "Can I download course materials?",
          a: "Premium course subscribers can download lesson materials and templates for offline access. Free courses are available to stream only.",
        },
        {
          q: "Do you offer certificates?",
          a: "Yes! Upon completing a course, you'll receive a certificate of completion that you can share on LinkedIn or add to your portfolio.",
        },
      ],
    },
    {
      category: "Templates",
      questions: [
        {
          q: "How do I use a template?",
          a: "Simply download the template JSON file and import it into your n8n instance. The template includes all nodes, connections, and configurations you need.",
        },
        {
          q: "Can I upload my own templates?",
          a: "Absolutely! You can submit your templates for community use. All submissions go through a moderation process to ensure quality and security.",
        },
        {
          q: "Are templates compatible with all n8n versions?",
          a: "Most templates work with recent n8n versions. Each template listing includes compatibility information and required node versions.",
        },
      ],
    },
    {
      category: "Server Hosting",
      questions: [
        {
          q: "What's included in server hosting?",
          a: "Our managed hosting includes a pre-configured n8n instance, automatic updates, daily backups, SSL certificates, and 24/7 monitoring. You can focus on building workflows while we handle the infrastructure.",
        },
        {
          q: "Can I access my server's database?",
          a: "Yes, you have full access to your server including database connections, environment variables, and custom node installations.",
        },
        {
          q: "What happens if my server goes down?",
          a: "Our monitoring system automatically detects issues and attempts to restart your server. Pro and Business plans include priority support for faster resolution.",
        },
      ],
    },
    {
      category: "Billing",
      questions: [
        {
          q: "How does billing work?",
          a: "Plans are billed monthly or annually. Server costs are separate and based on your chosen plan (Starter, Pro, or Business). You can cancel or change plans anytime.",
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept all major credit cards, PayPal, and bank transfers for annual subscriptions.",
        },
        {
          q: "Do you offer refunds?",
          a: "We offer a 30-day money-back guarantee for new subscribers. If you're not satisfied, contact our support team for a full refund.",
        },
      ],
    },
  ];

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
        <div className="container max-w-4xl mx-auto px-4 space-y-12">
          {/* Hero */}
          <div className="text-center">
            <Badge className="mb-4">Help Center</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground">
              Find answers to common questions about DigitalFlow
            </p>
          </div>

          {/* FAQ Sections */}
          {faqs.map((section) => (
            <div key={section.category}>
              <h2 className="text-2xl font-bold mb-6">{section.category}</h2>
              <Accordion type="single" collapsible className="space-y-2">
                {section.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${section.category}-${index}`}
                    data-testid={`accordion-${section.category.toLowerCase()}-${index}`}
                  >
                    <AccordionTrigger className="text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {/* Contact CTA */}
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Still have questions?</CardTitle>
              <CardDescription className="text-base">
                Our support team is here to help you succeed with DigitalFlow
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="lg" data-testid="button-contact-support">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
