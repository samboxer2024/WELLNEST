import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24-48 hours.",
    });
    
    setFormData({ name: "", email: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold font-heading text-foreground mb-6">
          Let's talk!
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
          Have questions about WellNest? Want to share feedback or need support? 
          We'd love to hear from you. We usually reply within 24–48 hours.
        </p>
      </section>

      {/* Contact Form & Info */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Send us a message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your question, feedback, or how we can help..."
                    className="min-h-[120px]"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <Button type="submit" size="lg" variant="hero" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="hover:shadow-card transition-smooth">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-heading text-foreground text-lg mb-2">Email Us</h3>
                    <p className="text-muted-foreground mb-1">hello@wellnest.app</p>
                    <p className="text-sm text-muted-foreground">
                      For general inquiries, support, and partnerships
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card transition-smooth">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-heading text-foreground text-lg mb-2">Response Time</h3>
                    <p className="text-muted-foreground mb-1">24-48 hours</p>
                    <p className="text-sm text-muted-foreground">
                      We typically respond within 1-2 business days
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card transition-smooth">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-heading text-foreground text-lg mb-2">Location</h3>
                    <p className="text-muted-foreground mb-1">Australia</p>
                    <p className="text-sm text-muted-foreground">
                      Proudly serving wellness enthusiasts worldwide
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-hero-gradient border-0">
              <CardContent className="p-8 text-center">
                <h3 className="font-semibold font-heading text-foreground text-lg mb-4">
                  Student? Ask about our discount!
                </h3>
                <p className="text-muted-foreground mb-4">
                  We offer special pricing for students during our launch period.
                </p>
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Quick Help */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold font-heading text-foreground text-center mb-12">
            Quick Help
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center hover:shadow-card transition-smooth">
              <CardContent className="p-6">
                <h3 className="font-semibold font-heading text-foreground mb-3">Account & Billing</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Questions about subscriptions, payments, or account settings.
                </p>
                <Button variant="outline" size="sm">
                  Get Help
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-smooth">
              <CardContent className="p-6">
                <h3 className="font-semibold font-heading text-foreground mb-3">Technical Support</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  App issues, sync problems, or feature questions.
                </p>
                <Button variant="outline" size="sm">
                  Report Issue
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-smooth">
              <CardContent className="p-6">
                <h3 className="font-semibold font-heading text-foreground mb-3">Feature Requests</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Ideas for new features or improvements to WellNest.
                </p>
                <Button variant="outline" size="sm">
                  Share Ideas
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h3 className="text-4xl font-bold font-heading text-foreground">
            Haven't started your wellness journey yet?
          </h3>
          <p className="text-xl text-muted-foreground">
            While you're here, why not give WellNest a try? Start building healthy habits today.
          </p>
          <Button size="lg" variant="hero" className="text-lg px-8 py-6">
            Start Free Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Contact;