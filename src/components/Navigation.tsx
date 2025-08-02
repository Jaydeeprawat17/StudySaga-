import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Menu, X, Sparkles, User, Settings } from "lucide-react";
import { useState } from "react";
import studyCompanion from "@/assets/study-companion.png";

interface NavigationProps {
  onSignInClick: () => void;
  onStartQuest: () => void;
}

const Navigation = ({ onSignInClick, onStartQuest }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Community", href: "#community" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-lg border-b border-white/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={studyCompanion} alt="StudySaga" className="w-10 h-10" />
              <Sparkles className="w-4 h-4 text-quest-gold absolute -top-1 -right-1 animate-pulse" />
            </div>
            <span className="text-2xl font-bold text-white">
              Study<span className="text-quest-gold">Saga</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-white/90 hover:text-white transition-colors duration-200 font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button 
              variant="ghost" 
              className="text-white hover:text-white hover:bg-white/10"
              onClick={onSignInClick}
            >
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Button>
            <Button variant="quest" size="sm" onClick={onStartQuest}>
              <Sparkles className="w-4 h-4 mr-2" />
              Start Quest
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:text-white hover:bg-white/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 mt-2 p-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left text-white/90 hover:text-white transition-colors duration-200 font-medium py-2"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/20 space-y-3">
                <Button 
                  variant="ghost" 
                  className="w-full text-white hover:text-white hover:bg-white/10"
                  onClick={onSignInClick}
                >
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
                <Button variant="quest" className="w-full" onClick={onStartQuest}>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Quest
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;