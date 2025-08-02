import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Gamepad2, 
  Clock, 
  BarChart3, 
  Users, 
  Shield,
  Zap,
  Star,
  Medal,
  Timer,
  BookOpen,
  Target
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Tutoring",
    description: "Get personalized explanations, hints, and feedback tailored to your learning style",
    gradient: "bg-gradient-magical",
    benefits: ["24/7 availability", "Adaptive responses", "Multiple learning styles"]
  },
  {
    icon: Gamepad2,
    title: "RPG-Style Progression",
    description: "Level up your avatar, unlock new worlds, and earn epic rewards for every achievement",
    gradient: "bg-gradient-quest",
    benefits: ["Character customization", "Achievement system", "Leaderboards"]
  },
  {
    icon: Clock,
    title: "Smart Scheduling",
    description: "AI creates optimal study plans based on your goals, deadlines, and available time",
    gradient: "bg-gradient-progress",
    benefits: ["Automatic planning", "Deadline tracking", "Time optimization"]
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description: "Detailed insights into your learning patterns, strengths, and areas for improvement",
    gradient: "bg-gradient-magical",
    benefits: ["Performance tracking", "Weakness identification", "Growth visualization"]
  },
  {
    icon: Timer,
    title: "Focus Mode",
    description: "Pomodoro timers with motivational coaching to maintain concentration and beat procrastination",
    gradient: "bg-gradient-quest",
    benefits: ["Distraction blocking", "Break reminders", "Motivation boosts"]
  },
  {
    icon: Users,
    title: "Study Communities",
    description: "Join study groups, participate in challenges, and learn with friends (privacy-first)",
    gradient: "bg-gradient-progress",
    benefits: ["Group challenges", "Peer support", "Social learning"]
  }
];

const FeatureGrid = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-magical bg-clip-text text-transparent">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            StudySaga combines cutting-edge AI with proven learning techniques to create the ultimate study experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-magical transition-all duration-300 hover:scale-105 border-border/50">
              <CardHeader>
                <div className={`w-14 h-14 ${feature.gradient} rounded-xl flex items-center justify-center mb-4 shadow-magical group-hover:shadow-glow transition-all duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {feature.description}
                </p>
                <div className="space-y-2">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">95%</div>
            <div className="text-sm text-muted-foreground">Improved Focus</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">3x</div>
            <div className="text-sm text-muted-foreground">Faster Learning</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-quest-gold mb-2">87%</div>
            <div className="text-sm text-muted-foreground">Higher Grades</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-magic-blue mb-2">10k+</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </div>
        </div>

        <div className="text-center mt-16">
          <Button variant="magical" size="xl" className="shadow-magical hover:shadow-glow">
            <Star className="w-5 h-5 mr-2" />
            Start Your Adventure Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;