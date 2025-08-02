import { Card, CardContent } from "@/components/ui/card";
import { 
  User, 
  Map, 
  Target, 
  Play, 
  Trophy, 
  BarChart3,
  Sparkles,
  Zap,
  Brain
} from "lucide-react";

const steps = [
  {
    step: 1,
    title: "Create Your Avatar",
    description: "Choose your learning companion and set up your profile with study goals and preferences.",
    icon: User,
    gradient: "bg-gradient-magical",
    details: ["Pick your avatar character", "Set study schedule", "Define learning goals"]
  },
  {
    step: 2,
    title: "Choose Subject Worlds", 
    description: "Select the subjects you want to master. Each becomes a themed world with unique challenges.",
    icon: Map,
    gradient: "bg-gradient-quest",
    details: ["Math Mountains", "Science Swamp", "History Highlands", "& many more!"]
  },
  {
    step: 3,
    title: "Start Your Quests",
    description: "Begin with foundation quests and work your way up to boss battles (major exams).",
    icon: Target,
    gradient: "bg-gradient-progress",
    details: ["Bite-sized learning sessions", "Adaptive difficulty", "Story-driven content"]
  },
  {
    step: 4,
    title: "Focus Mode Activated",
    description: "Enter deep learning with Pomodoro timers, AI coaching, and distraction blocking.",
    icon: Play,
    gradient: "bg-gradient-magical",
    details: ["25-minute focus sessions", "AI motivation nudges", "Break reminders"]
  },
  {
    step: 5,
    title: "Earn Rewards & Level Up",
    description: "Gain XP, unlock achievements, and customize your avatar as you progress.",
    icon: Trophy,
    gradient: "bg-gradient-quest",
    details: ["Experience points", "Achievement badges", "Avatar customization"]
  },
  {
    step: 6,
    title: "Track Your Growth",
    description: "Monitor your learning journey with detailed analytics and personalized insights.",
    icon: BarChart3,
    gradient: "bg-gradient-progress",
    details: ["Progress analytics", "Strength identification", "Improvement suggestions"]
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-magical bg-clip-text text-transparent">
            How StudySaga Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform your study routine into an epic adventure in just 6 simple steps
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <Card 
                key={step.step} 
                className="group hover:shadow-magical transition-all duration-500 hover:scale-105 border-border/50 relative overflow-hidden"
              >
                {/* Step number indicator */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-magical text-white text-sm font-bold flex items-center justify-center">
                  {step.step}
                </div>

                <CardContent className="p-6">
                  <div className={`w-16 h-16 ${step.gradient} rounded-xl flex items-center justify-center mb-6 shadow-magical group-hover:shadow-glow transition-all duration-300`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-4 text-foreground">
                    {step.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="space-y-2">
                    {step.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <Sparkles className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{detail}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                {/* Connecting line (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-gradient-magical opacity-50"></div>
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-primary border-y-2 border-y-transparent"></div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* AI Features Highlight */}
        <div className="mt-20 max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-magical rounded-full flex items-center justify-center shadow-glow">
                  <Brain className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-3xl font-bold mb-4 bg-gradient-magical bg-clip-text text-transparent">
                Powered by Advanced AI
              </h3>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Our AI study companion adapts to your learning style, provides instant explanations, 
                and creates personalized content to help you succeed.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Zap className="w-8 h-8 text-quest-gold mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Instant Help</h4>
                  <p className="text-sm text-muted-foreground">Get explanations anytime, anywhere</p>
                </div>
                <div className="text-center">
                  <Target className="w-8 h-8 text-accent mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Adaptive Learning</h4>
                  <p className="text-sm text-muted-foreground">Content adjusts to your pace</p>
                </div>
                <div className="text-center">
                  <Sparkles className="w-8 h-8 text-magic-blue mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Smart Feedback</h4>
                  <p className="text-sm text-muted-foreground">Personalized tips and encouragement</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;