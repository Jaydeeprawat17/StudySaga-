import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Sparkles, 
  User, 
  BookOpen, 
  Target, 
  Play, 
  ChevronRight,
  Mountain,
  FlaskConical,
  Clock,
  Globe,
  Calculator,
  Palette,
  Music,
  Languages
} from "lucide-react";
import studyCompanion from "@/assets/study-companion.png";

interface QuestOnboardingProps {
  isOpen: boolean;
  onClose: () => void;
}

const avatarOptions = [
  { id: 1, name: "Scholar Dragon", emoji: "🐲", color: "bg-gradient-magical" },
  { id: 2, name: "Wise Owl", emoji: "🦉", color: "bg-gradient-quest" },
  { id: 3, name: "Learning Fox", emoji: "🦊", color: "bg-gradient-progress" },
  { id: 4, name: "Study Cat", emoji: "🐱", color: "bg-accent" },
];

const subjectWorlds = [
  { id: "math", name: "Math Mountains", icon: Calculator, description: "Conquer equations and formulas", color: "bg-blue-500" },
  { id: "science", name: "Science Swamp", icon: FlaskConical, description: "Explore the mysteries of nature", color: "bg-green-500" },
  { id: "history", name: "History Highlands", icon: Clock, description: "Journey through time", color: "bg-amber-500" },
  { id: "geography", name: "Geography Gardens", icon: Globe, description: "Discover the world", color: "bg-emerald-500" },
  { id: "english", name: "Literature Lakes", icon: BookOpen, description: "Dive into stories and grammar", color: "bg-purple-500" },
  { id: "art", name: "Art Archipelago", icon: Palette, description: "Create and appreciate beauty", color: "bg-pink-500" },
  { id: "music", name: "Melody Meadows", icon: Music, description: "Master the language of sound", color: "bg-indigo-500" },
  { id: "languages", name: "Language Lands", icon: Languages, description: "Speak new tongues", color: "bg-red-500" },
];

const QuestOnboarding = ({ isOpen, onClose }: QuestOnboardingProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState({
    name: "",
    avatar: avatarOptions[0],
    subjects: [] as string[],
    studyGoals: "",
    hoursPerDay: "1",
    strongestSubject: "",
    weakestSubject: "",
    exams: "",
  });

  if (!isOpen) return null;

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handleSubjectToggle = (subjectId: string) => {
    setUserData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subjectId)
        ? prev.subjects.filter(id => id !== subjectId)
        : [...prev.subjects, subjectId]
    }));
  };

  const startFirstQuest = () => {
    // Here we would navigate to the actual quest interface
    console.log("Starting first quest with data:", userData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto bg-gradient-to-br from-background to-secondary/30 border-primary/20">
        
        {/* Step 1: Avatar Creation & Welcome */}
        {currentStep === 1 && (
          <>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <img src={studyCompanion} alt="AI Mentor" className="w-20 h-20 animate-bounce" />
              </div>
              <CardTitle className="text-3xl bg-gradient-magical bg-clip-text text-transparent">
                Welcome to StudySaga!
              </CardTitle>
              <p className="text-muted-foreground text-lg">
                Your journey to mastering knowledge begins now. Let's create your learning avatar!
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-lg font-semibold">What should we call you, brave learner?</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={userData.name}
                  onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-2"
                />
              </div>

              <div>
                <Label className="text-lg font-semibold mb-4 block">Choose your learning companion:</Label>
                <div className="grid grid-cols-2 gap-4">
                  {avatarOptions.map((avatar) => (
                    <div
                      key={avatar.id}
                      onClick={() => setUserData(prev => ({ ...prev, avatar }))}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                        userData.avatar.id === avatar.id 
                          ? 'border-primary bg-primary/10 shadow-magical' 
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">{avatar.emoji}</div>
                        <div className="font-semibold">{avatar.name}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={nextStep} variant="magical" disabled={!userData.name}>
                  Continue Your Journey
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 2: Choose Subject Worlds */}
        {currentStep === 2 && (
          <>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl bg-gradient-magical bg-clip-text text-transparent">
                Choose Your Realms
              </CardTitle>
              <p className="text-muted-foreground text-lg">
                Select the subject worlds you want to explore and master
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjectWorlds.map((world) => (
                  <div
                    key={world.id}
                    onClick={() => handleSubjectToggle(world.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                      userData.subjects.includes(world.id)
                        ? 'border-primary bg-primary/10 shadow-magical'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 ${world.color} rounded-lg flex items-center justify-center`}>
                        <world.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">{world.name}</div>
                        <div className="text-sm text-muted-foreground">{world.description}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between">
                <Button onClick={prevStep} variant="outline">
                  Back
                </Button>
                <Button onClick={nextStep} variant="magical" disabled={userData.subjects.length === 0}>
                  Explore These Realms
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 3: Setup Study Goals */}
        {currentStep === 3 && (
          <>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl bg-gradient-magical bg-clip-text text-transparent">
                Set Your Quest Goals
              </CardTitle>
              <p className="text-muted-foreground text-lg">
                Tell us about your learning objectives so we can craft the perfect adventure
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="studyGoals" className="text-lg font-semibold">What are you studying for?</Label>
                <Textarea
                  id="studyGoals"
                  placeholder="e.g., Final exams, SATs, improving grades in math..."
                  value={userData.studyGoals}
                  onChange={(e) => setUserData(prev => ({ ...prev, studyGoals: e.target.value }))}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="hours" className="text-lg font-semibold">How many hours can you study per day?</Label>
                <select
                  id="hours"
                  value={userData.hoursPerDay}
                  onChange={(e) => setUserData(prev => ({ ...prev, hoursPerDay: e.target.value }))}
                  className="w-full mt-2 p-2 border border-input rounded-md bg-background"
                >
                  <option value="0.5">30 minutes</option>
                  <option value="1">1 hour</option>
                  <option value="1.5">1.5 hours</option>
                  <option value="2">2 hours</option>
                  <option value="3">3 hours</option>
                  <option value="4">4+ hours</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="strongest" className="text-lg font-semibold">Your strongest subject?</Label>
                  <select
                    id="strongest"
                    value={userData.strongestSubject}
                    onChange={(e) => setUserData(prev => ({ ...prev, strongestSubject: e.target.value }))}
                    className="w-full mt-2 p-2 border border-input rounded-md bg-background"
                  >
                    <option value="">Select...</option>
                    {subjectWorlds.filter(w => userData.subjects.includes(w.id)).map(world => (
                      <option key={world.id} value={world.id}>{world.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="weakest" className="text-lg font-semibold">Which needs the most help?</Label>
                  <select
                    id="weakest"
                    value={userData.weakestSubject}
                    onChange={(e) => setUserData(prev => ({ ...prev, weakestSubject: e.target.value }))}
                    className="w-full mt-2 p-2 border border-input rounded-md bg-background"
                  >
                    <option value="">Select...</option>
                    {subjectWorlds.filter(w => userData.subjects.includes(w.id)).map(world => (
                      <option key={world.id} value={world.id}>{world.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-between">
                <Button onClick={prevStep} variant="outline">
                  Back
                </Button>
                <Button onClick={nextStep} variant="magical">
                  Create My Quest Map
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 4: First Quest Begins */}
        {currentStep === 4 && (
          <>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl bg-gradient-magical bg-clip-text text-transparent">
                Your First Quest Awaits!
              </CardTitle>
              <p className="text-muted-foreground text-lg">
                Welcome to {subjectWorlds.find(w => w.id === userData.weakestSubject)?.name || "your learning journey"}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center bg-gradient-to-br from-primary/10 to-accent/10 p-6 rounded-xl border border-primary/20">
                <div className="text-6xl mb-4">⚔️</div>
                <h3 className="text-2xl font-bold mb-2">Quest: Foundation Fortress</h3>
                <p className="text-muted-foreground mb-4">
                  "To master {subjectWorlds.find(w => w.id === userData.weakestSubject)?.name}, you must first strengthen your foundation. 
                  Defeat the Confusion Goblin by completing this introductory challenge!"
                </p>
                
                <div className="bg-quest-gold/10 p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-center gap-2 text-quest-gold font-semibold">
                    <Target className="w-5 h-5" />
                    Quest Rewards: 100 XP + Gold Coins
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  <strong>Quest Duration:</strong> 25 minutes (Pomodoro session)<br/>
                  <strong>Your AI Mentor:</strong> Will guide you every step of the way
                </div>
              </div>

              <div className="bg-gradient-to-r from-accent/10 to-magic-blue/10 p-4 rounded-xl border border-accent/20">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  What happens next:
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 🎯 Focus mode activates with Pomodoro timer</li>
                  <li>• 🤖 AI tutor provides personalized explanations</li>
                  <li>• ⚡ Real-time feedback and encouragement</li>
                  <li>• 🏆 Earn XP and unlock achievements</li>
                </ul>
              </div>

              <div className="flex justify-between">
                <Button onClick={prevStep} variant="outline">
                  Back
                </Button>
                <Button onClick={startFirstQuest} variant="hero" className="animate-pulse">
                  <Play className="w-5 h-5 mr-2" />
                  Begin My Quest!
                </Button>
              </div>
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
};

export default QuestOnboarding;