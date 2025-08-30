import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold font-heading text-foreground mb-6">
          Start free, upgrade anytime
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
          Choose the plan that works for you. Start building healthy habits today with our free plan, 
          or unlock the full experience with Premium.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <Card className="relative border-2 hover:shadow-card transition-smooth">
            <CardHeader className="text-center pb-8">
              <CardTitle className="font-heading text-3xl mb-2">Free Plan</CardTitle>
              <CardDescription className="text-lg">Perfect to get started</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-bold font-heading text-foreground">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground">Basic habit tracking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground">7-day meal ideas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground">3 quick workouts</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground">Mood check-ins</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground">Basic progress tracking</span>
                </div>
              </div>
              <Button size="lg" variant="outline" className="w-full">
                Start Free Today
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Premium Plan */}
          <Card className="relative border-2 border-primary/50 hover:shadow-glow transition-smooth">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-wellness-gradient text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>Most Popular</span>
              </div>
            </div>
            <CardHeader className="text-center pb-8 pt-8">
              <CardTitle className="font-heading text-3xl mb-2">Premium Plan</CardTitle>
              <CardDescription className="text-lg">Full personalized experience</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-bold font-heading text-foreground">$6.99</span>
                <span className="text-muted-foreground">/month AUD</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Everything in Free, plus:</span>
                </div>
                <div className="flex items-center space-x-3 ml-6">
                  <Check className="w-5 h-5 text-secondary" />
                  <span className="text-foreground">Personalized daily plans</span>
                </div>
                <div className="flex items-center space-x-3 ml-6">
                  <Check className="w-5 h-5 text-secondary" />
                  <span className="text-foreground">Smart grocery lists</span>
                </div>
                <div className="flex items-center space-x-3 ml-6">
                  <Check className="w-5 h-5 text-secondary" />
                  <span className="text-foreground">Full workout library</span>
                </div>
                <div className="flex items-center space-x-3 ml-6">
                  <Check className="w-5 h-5 text-secondary" />
                  <span className="text-foreground">Challenges & social features</span>
                </div>
                <div className="flex items-center space-x-3 ml-6">
                  <Check className="w-5 h-5 text-secondary" />
                  <span className="text-foreground">Apple Health & Google Fit sync</span>
                </div>
                <div className="flex items-center space-x-3 ml-6">
                  <Check className="w-5 h-5 text-secondary" />
                  <span className="text-foreground">Advanced analytics</span>
                </div>
                <div className="flex items-center space-x-3 ml-6">
                  <Check className="w-5 h-5 text-secondary" />
                  <span className="text-foreground">Priority support</span>
                </div>
              </div>
              <Button size="lg" variant="hero" className="w-full">
                Start Premium Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Student Discount Note */}
        <div className="text-center mt-12">
          <div className="bg-muted/50 rounded-lg p-6 max-w-2xl mx-auto">
            <h4 className="font-semibold font-heading text-foreground mb-2">Student Discount Available</h4>
            <p className="text-muted-foreground">
              Are you a student? Contact us to learn about our special student pricing during launch.
            </p>
            <Link to="/contact">
              <Button variant="outline" className="mt-4">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4">
        <h3 className="text-3xl font-bold font-heading text-foreground text-center mb-12">
          Frequently Asked Questions
        </h3>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="space-y-4">
            <h4 className="font-semibold font-heading text-foreground">Can I cancel anytime?</h4>
            <p className="text-muted-foreground">
              Yes! You can cancel your Premium subscription at any time. You'll continue to have access 
              to Premium features until the end of your billing period.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold font-heading text-foreground">Is my data secure?</h4>
            <p className="text-muted-foreground">
              Absolutely. We use industry-standard encryption and never share your personal wellness data 
              with third parties.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold font-heading text-foreground">Do you offer refunds?</h4>
            <p className="text-muted-foreground">
              We offer a 30-day money-back guarantee if you're not satisfied with your Premium experience.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold font-heading text-foreground">Can I switch between plans?</h4>
            <p className="text-muted-foreground">
              Yes! You can upgrade from Free to Premium anytime, or downgrade at the end of your billing cycle.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold font-heading text-foreground mb-6">
            Ready to start your wellness journey?
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of people who've made healthy habits a sustainable part of their daily routine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero" className="text-lg px-8 py-6">
              Start Free Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Link to="/features">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Explore Features
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;