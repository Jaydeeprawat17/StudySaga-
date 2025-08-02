import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Zap, Trophy, BookOpen, Users, Target } from "lucide-react";
import heroWorld from "@/assets/hero-world.png";
import studyCompanion from "@/assets/study-companion.png";

interface HeroProps {
  onStartQuest: () => void;
}

const Hero = ({ onStartQuest }: HeroProps) => {
  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-2 h-2 bg-quest-gold rounded-full animate-pulse opacity-70"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-magic-cyan rounded-full animate-ping opacity-60"></div>
        <div className="absolute bottom-40 left-16 w-3 h-3 bg-primary-glow rounded-full animate-bounce opacity-50"></div>
        <div className="absolute top-60 left-1/3 w-1.5 h-1.5 bg-energy-orange rounded-full animate-pulse opacity-80"></div>
        <div className="absolute bottom-60 right-20 w-2 h-2 bg-accent rounded-full animate-ping opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <img
                src={studyCompanion}
                alt="StudySaga Companion"
                className="w-24 h-24 animate-bounce"
              />
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-6 h-6 text-quest-gold animate-pulse" />
              </div>
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Study<span className="text-quest-gold">Saga</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto">
            Transform your learning journey into an epic adventure
          </p>

          <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
            Level up your knowledge, defeat procrastination, and unlock your
            academic potential with AI-powered quests
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="hero"
              size="xl"
              className="group"
              onClick={onStartQuest}
            >
              Start Your Quest
              <Zap className="w-5 h-5 group-hover:animate-pulse" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20"
            >
              Watch Demo
              <BookOpen className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* World Preview */}
        <div className="relative max-w-6xl mx-auto mb-16">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={heroWorld}
              alt="StudySaga Learning Worlds"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="bg-white/10 border-white/20 backdrop-blur-lg hover:bg-white/15 transition-all duration-300 hover:shadow-glow hover:scale-105">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-gradient-magical rounded-full flex items-center justify-center mx-auto mb-4 shadow-magical">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                AI Study Companion
              </h3>
              <p className="text-white/80">
                Your personal tutor that adapts to your learning style and
                provides instant help
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-lg hover:bg-white/15 transition-all duration-300 hover:shadow-quest hover:scale-105">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-gradient-quest rounded-full flex items-center justify-center mx-auto mb-4 shadow-quest">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Gamified Learning
              </h3>
              <p className="text-white/80">
                Complete quests, earn XP, and unlock achievements as you master
                new concepts
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-lg hover:bg-white/15 transition-all duration-300 hover:shadow-magical hover:scale-105">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-gradient-progress rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Smart Progress
              </h3>
              <p className="text-white/80">
                Track your journey with detailed analytics and personalized
                study plans
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-white/90 text-lg mb-6">
            Join thousands of students already on their learning adventure
          </p>
          <div className="flex items-center justify-center gap-2 text-white/70">
            <Users className="w-5 h-5" />
            <span>10,000+ Active Learners</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
