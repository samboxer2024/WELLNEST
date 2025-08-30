import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold font-heading text-foreground mb-6">
          Why we built WellNest
        </h1>
        <div className="max-w-4xl mx-auto">
          <p className="text-xl text-muted-foreground leading-relaxed">
            Health shouldn't feel like a full-time job. WellNest is designed for busy people who want 
            simple, science-backed ways to feel better every day. We believe in progress, not perfection—
            because small wins add up.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold font-heading text-foreground">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To make healthy living effortless for busy people by turning small, manageable actions 
              into daily wins. We provide a personalized digital wellness companion that simplifies 
              nutrition, fitness, and mental well-being into one easy-to-follow plan.
            </p>
            <div className="bg-primary/5 rounded-lg p-6">
              <h3 className="font-semibold font-heading text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                To make healthy living effortless for busy people by turning small, manageable actions into daily wins.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="bg-wellness-gradient rounded-2xl p-8 text-center">
              <h3 className="text-3xl font-bold font-heading text-primary-foreground mb-4">
                Healthy habits, made easy.
              </h3>
              <p className="text-primary-foreground/90 text-lg">
                Our tagline isn't just marketing—it's our promise to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold font-heading text-foreground text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-card transition-smooth">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold font-heading text-foreground text-xl mb-3">Simplicity</h3>
                <p className="text-muted-foreground">
                  Make wellness easy and stress-free for everyone
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-smooth">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-semibold font-heading text-foreground text-xl mb-3">Inclusivity</h3>
                <p className="text-muted-foreground">
                  Accessible for everyone, regardless of fitness level
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-smooth">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-semibold font-heading text-foreground text-xl mb-3">Science-backed</h3>
                <p className="text-muted-foreground">
                  Evidence-informed recommendations you can trust
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-card transition-smooth">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold font-heading text-foreground text-xl mb-3">Progress over perfection</h3>
                <p className="text-muted-foreground">
                  Focus on small, sustainable changes that last
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-heading text-foreground">
              The Problem We're Solving
            </h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                People struggle with consistency in their wellness journey due to lack of time, 
                low motivation, and overwhelming information.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Busy students and professionals often skip meals, lack time for exercise, 
                and neglect their mental well-being. This leads to fatigue, stress, weight gain, 
                and long-term health risks.
              </p>
              <p className="font-medium text-foreground">
                The need: A simple, motivating solution that fits into daily life.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-heading text-foreground">
              Our Solution
            </h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                WellNest integrates nutrition, fitness, and mental well-being into one seamless platform. 
                Unlike other apps that focus on just one aspect, we provide a holistic approach to wellness.
              </p>
              <div className="bg-card rounded-lg p-6 space-y-3">
                <h4 className="font-semibold font-heading text-foreground">What makes us different:</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• All-in-one platform combining Eat, Move, and Mood</li>
                  <li>• Adaptive AI planning for real-life schedules</li>
                  <li>• Gamified experience without stress</li>
                  <li>• Affordable pricing vs. multiple single-purpose apps</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="bg-hero-gradient py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold font-heading text-foreground text-center mb-12">
            Built for Real People
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-card transition-smooth">
              <CardContent className="p-8">
                <h3 className="font-semibold font-heading text-foreground text-xl mb-4">Meet Priya, 24</h3>
                <p className="text-muted-foreground mb-4">University student</p>
                <p className="text-muted-foreground leading-relaxed">
                  "I want better energy without rigid diets or expensive gym memberships. 
                  WellNest helps me build healthy habits that fit my student budget and busy schedule."
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-card transition-smooth">
              <CardContent className="p-8">
                <h3 className="font-semibold font-heading text-foreground text-xl mb-4">Meet Leo, 29</h3>
                <p className="text-muted-foreground mb-4">Management consultant</p>
                <p className="text-muted-foreground leading-relaxed">
                  "I need quick stress relief and simple meal tips that work with my hectic travel schedule. 
                  WellNest gives me 5-minute solutions that actually make a difference."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h3 className="text-4xl font-bold font-heading text-foreground">
            Ready to join our mission?
          </h3>
          <p className="text-xl text-muted-foreground">
            Be part of a community that believes wellness should be simple, sustainable, and accessible to everyone.
          </p>
          <Button size="lg" variant="hero" className="text-lg px-8 py-6">
            Start Your Journey Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;