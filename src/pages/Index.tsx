import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Apple, Utensils, Zap, Heart, Target, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-wellness.jpg";

const Index = () => {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative bg-hero-gradient py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold font-heading text-foreground leading-tight">
                Healthy habits, 
                <span className="bg-wellness-gradient bg-clip-text text-transparent"> made easy</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Small steps you can actually stick to—food, movement, and mood in one simple daily plan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="hero" className="text-lg px-8 py-6">
                  Start Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  See Pricing
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Person practicing wellness in a bright, peaceful room"
                className="rounded-2xl shadow-glow w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-heading text-foreground mb-4">
            Three pillars of wellness, one simple app
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Focus on what matters most: eating well, moving your body, and caring for your mood.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="relative group hover:shadow-card transition-smooth border-primary/10">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl">Personal Plan</CardTitle>
              <CardDescription className="text-lg">
                Tiny steps that fit your schedule
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Get personalized daily habits based on your lifestyle, preferences, and time availability. 
                No overwhelming meal prep or rigid schedules.
              </p>
            </CardContent>
          </Card>

          <Card className="relative group hover:shadow-card transition-smooth border-secondary/10">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Apple className="w-8 h-8 text-secondary" />
              </div>
              <CardTitle className="font-heading text-2xl">Quick Meals</CardTitle>
              <CardDescription className="text-lg">
                Healthy, budget-friendly ideas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Simple recipes and smart grocery lists that save time and money. 
                Perfect for busy students and professionals.
              </p>
            </CardContent>
          </Card>

          <Card className="relative group hover:shadow-card transition-smooth border-accent/10">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <CardTitle className="font-heading text-2xl">2–10 Min Workouts</CardTitle>
              <CardDescription className="text-lg">
                Desk-friendly sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Quick movement breaks you can do anywhere. No gym required, 
                perfect for your home or office.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold font-heading text-foreground">
                Everything you need in one place
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">Mood tracking & patterns</h4>
                    <p className="text-muted-foreground">Understand your emotional wellness journey</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Target className="w-5 h-5 text-secondary mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">Streaks & motivation</h4>
                    <p className="text-muted-foreground">Gamified experience to keep you engaged</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Smartphone className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">Smart integrations</h4>
                    <p className="text-muted-foreground">Sync with Apple Health & Google Fit</p>
                  </div>
                </div>
              </div>
              <Link to="/features">
                <Button variant="wellness" size="lg">
                  Explore All Features
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <h4 className="text-2xl font-bold font-heading text-foreground mb-6">Today's Plan</h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-primary/5 rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-foreground">Have a healthy breakfast</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-secondary/5 rounded-lg">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-foreground">5-minute desk stretch</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-accent/5 rounded-lg">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-foreground">Check in with your mood</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h3 className="text-4xl font-bold font-heading text-foreground">
            Ready to feel better?
          </h3>
          <p className="text-xl text-muted-foreground">
            Join thousands of people who've made wellness a sustainable part of their daily routine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero" className="text-lg px-8 py-6">
              Start Free Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;