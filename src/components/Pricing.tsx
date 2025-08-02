import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Sparkles, Crown, Zap, Star } from "lucide-react";

const plans = [
  {
    name: "Explorer",
    price: "Free",
    period: "forever",
    description: "Perfect for getting started with your learning journey",
    gradient: "bg-gradient-progress",
    icon: Sparkles,
    features: [
      "3 Subject Worlds",
      "Basic AI Tutor",
      "5 Quests per day",
      "Progress tracking",
      "Mobile app access",
      "Community access"
    ],
    limitations: [
      "Limited daily quests",
      "Basic customization"
    ],
    cta: "Start Free Quest",
    popular: false
  },
  {
    name: "Adventurer", 
    price: "$9.99",
    period: "per month",
    description: "Unlock the full StudySaga experience with unlimited learning",
    gradient: "bg-gradient-magical",
    icon: Crown,
    features: [
      "All Subject Worlds",
      "Advanced AI Tutor",
      "Unlimited Quests", 
      "Detailed Analytics",
      "Custom Study Plans",
      "Focus Mode Premium",
      "Avatar Customization",
      "Priority Support",
      "Offline Mode"
    ],
    limitations: [],
    cta: "Upgrade to Adventurer",
    popular: true
  },
  {
    name: "Legend",
    price: "$19.99", 
    period: "per month",
    description: "Ultimate package for serious learners and study groups",
    gradient: "bg-gradient-quest",
    icon: Star,
    features: [
      "Everything in Adventurer",
      "Family/Group Management",
      "Advanced AI Conversations",
      "Custom Quest Creation",
      "Teacher Dashboard",
      "Parent Progress Reports",
      "1-on-1 AI Tutoring Sessions",
      "Exam Preparation Mode",
      "Early Access Features"
    ],
    limitations: [],
    cta: "Become a Legend",
    popular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-secondary/20 via-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-magical bg-clip-text text-transparent">
            Choose Your Adventure Level
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start your learning journey for free, then unlock more powerful features as you progress
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={plan.name}
              className={`relative hover:shadow-magical transition-all duration-500 hover:scale-105 ${
                plan.popular 
                  ? 'border-primary shadow-magical scale-105 lg:scale-110' 
                  : 'border-border/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-magical text-white px-6 py-2 rounded-full text-sm font-semibold shadow-glow">
                    Most Popular ⭐
                  </div>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 ${plan.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-magical`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                
                <CardTitle className="text-2xl font-bold">
                  {plan.name}
                </CardTitle>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </div>
                  <div className="text-muted-foreground">
                    {plan.period}
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations.map((limitation, i) => (
                    <div key={`limitation-${i}`} className="flex items-center gap-3 opacity-60">
                      <div className="w-5 h-5 border border-muted-foreground rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-0.5 bg-muted-foreground"></div>
                      </div>
                      <span className="text-sm text-muted-foreground">{limitation}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant={plan.popular ? "magical" : "outline"} 
                  className="w-full"
                  size="lg"
                >
                  {plan.cta}
                  {plan.popular && <Zap className="w-4 h-4 ml-2" />}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Money-back guarantee */}
        <div className="text-center mt-16">
          <Card className="inline-block bg-gradient-to-r from-accent/10 to-magic-blue/10 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-center gap-3 text-accent mb-2">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">30-Day Money-Back Guarantee</span>
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-sm text-muted-foreground">
                Not satisfied? Get a full refund within 30 days, no questions asked.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
          
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">Can I switch plans anytime?</h4>
                <p className="text-muted-foreground text-sm">
                  Absolutely! You can upgrade, downgrade, or cancel your subscription anytime. 
                  Changes take effect immediately.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">Is there a student discount?</h4>
                <p className="text-muted-foreground text-sm">
                  Yes! Students get 50% off all paid plans with a valid student email. 
                  Teachers get free Legend access for their classrooms.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">How does the AI tutoring work?</h4>
                <p className="text-muted-foreground text-sm">
                  Our AI adapts to your learning style, provides explanations in multiple ways, 
                  and creates personalized content based on your progress and preferences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;