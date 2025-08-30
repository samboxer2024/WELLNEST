import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Utensils, 
  Zap, 
  Heart, 
  Target, 
  Smartphone, 
  ShoppingCart,
  Users,
  TrendingUp,
  CheckCircle,
  Clock
} from "lucide-react";
import featuresImage from "@/assets/features-wellness.jpg";

const Features = () => {
  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold font-heading text-foreground mb-6">
          Everything you need in one app
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
          WellNest combines nutrition, fitness, and mental well-being into one seamless experience. 
          Build lasting habits with features designed for real life.
        </p>
        <img 
          src={featuresImage} 
          alt="WellNest app features overview"
          className="rounded-2xl shadow-card mx-auto max-w-4xl w-full"
        />
      </section>

      {/* Main Features Grid */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Personalized Planning */}
          <Card className="group hover:shadow-card transition-smooth border-primary/10">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl">Personalized Daily Plans</CardTitle>
              <CardDescription>
                Tailored goals and habits based on your time, preferences, and lifestyle
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Custom habit recommendations</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Adaptive scheduling</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Progress tracking</span>
              </div>
            </CardContent>
          </Card>

          {/* Meal Planning */}
          <Card className="group hover:shadow-card transition-smooth border-secondary/10">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle className="font-heading text-2xl">Meal Plans & Grocery Lists</CardTitle>
              <CardDescription>
                Simple, healthy recipes with auto-generated shopping lists
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <ShoppingCart className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Smart grocery lists</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Quick 15-minute meals</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Budget-friendly options</span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Workouts */}
          <Card className="group hover:shadow-card transition-smooth border-accent/10">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="font-heading text-2xl">Quick Workouts</CardTitle>
              <CardDescription>
                2–10 minute sessions that can be done at home or at a desk
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">No equipment needed</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Desk-friendly exercises</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Video demonstrations</span>
              </div>
            </CardContent>
          </Card>

          {/* Mood Tracking */}
          <Card className="group hover:shadow-card transition-smooth">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl">Mood Check-ins</CardTitle>
              <CardDescription>
                Track stress and emotional well-being patterns
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Mood pattern insights</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Daily emotional check-ins</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Stress management tips</span>
              </div>
            </CardContent>
          </Card>

          {/* Gamification */}
          <Card className="group hover:shadow-card transition-smooth">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle className="font-heading text-2xl">Gamified Motivation</CardTitle>
              <CardDescription>
                Streaks, badges, and challenges to keep you engaged
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Daily streak tracking</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Community challenges</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span className="text-sm text-muted-foreground">Achievement badges</span>
              </div>
            </CardContent>
          </Card>

          {/* Integration */}
          <Card className="group hover:shadow-card transition-smooth">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="font-heading text-2xl">Smart Integration</CardTitle>
              <CardDescription>
                Sync with Apple Health & Google Fit for complete tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Apple Health sync</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Google Fit integration</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted-foreground">Wearable device support</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="bg-hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold font-heading text-foreground mb-6">
            Why choose WellNest?
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-3">
              <h4 className="text-2xl font-semibold font-heading text-foreground">All-in-One</h4>
              <p className="text-muted-foreground">
                Nutrition, fitness, and mood tracking in one seamless platform
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="text-2xl font-semibold font-heading text-foreground">Science-Backed</h4>
              <p className="text-muted-foreground">
                Evidence-informed recommendations from wellness experts
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="text-2xl font-semibold font-heading text-foreground">Real Life</h4>
              <p className="text-muted-foreground">
                Designed for busy people with practical, achievable habits
              </p>
            </div>
          </div>
          <div className="mt-12">
            <Button size="lg" variant="hero" className="text-lg px-8 py-6">
              Start Your Wellness Journey
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;