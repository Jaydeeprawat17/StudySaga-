import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Community from "@/components/Community";
import QuestOnboarding from "@/components/QuestOnboarding";
import SignInModal from "@/components/SignInModal";

const Index = () => {
  const [isQuestOnboardingOpen, setIsQuestOnboardingOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const handleStartQuest = () => {
    setIsQuestOnboardingOpen(true);
  };

  const handleSignInClick = () => {
    setIsSignInOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navigation 
        onSignInClick={handleSignInClick}
        onStartQuest={handleStartQuest}
      />
      <Hero onStartQuest={handleStartQuest} />
      <FeatureGrid />
      <HowItWorks />
      <Pricing />
      <Community />
      
      <QuestOnboarding 
        isOpen={isQuestOnboardingOpen}
        onClose={() => setIsQuestOnboardingOpen(false)}
      />
      
      <SignInModal 
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />
    </div>
  );
};

export default Index;
