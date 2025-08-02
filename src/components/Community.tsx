import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Trophy, 
  MessageCircle, 
  Heart, 
  Star,
  Zap,
  Target,
  BookOpen,
  Crown,
  Shield,
  Sparkles
} from "lucide-react";

const communityStats = [
  { icon: Users, label: "Active Learners", value: "10,000+", color: "text-blue-500" },
  { icon: Trophy, label: "Quests Completed", value: "50,000+", color: "text-quest-gold" },
  { icon: MessageCircle, label: "Study Groups", value: "500+", color: "text-accent" },
  { icon: Star, label: "Average Rating", value: "4.9/5", color: "text-energy-orange" },
];

const leaderboard = [
  { rank: 1, name: "Sarah Chen", avatar: "SC", level: 47, xp: 15420, badge: "Dragon Slayer", badgeColor: "bg-quest-gold" },
  { rank: 2, name: "Alex Rivera", avatar: "AR", level: 43, xp: 14850, badge: "Math Master", badgeColor: "bg-magic-blue" },
  { rank: 3, name: "Jordan Kim", avatar: "JK", level: 41, xp: 13290, badge: "Science Sage", badgeColor: "bg-accent" },
  { rank: 4, name: "Taylor Brown", avatar: "TB", level: 38, xp: 12100, badge: "History Hero", badgeColor: "bg-energy-orange" },
  { rank: 5, name: "Morgan Lee", avatar: "ML", level: 35, xp: 11200, badge: "Quest Hunter", badgeColor: "bg-primary" },
];

const testimonials = [
  {
    name: "Emma Watson",
    grade: "11th Grade",
    avatar: "EW",
    text: "StudySaga completely changed how I approach studying. Math used to be my worst subject, now I actually look forward to it!",
    achievement: "Improved from C to A+ in Math"
  },
  {
    name: "Marcus Johnson", 
    grade: "12th Grade",
    avatar: "MJ",
    text: "The AI tutor explains things in a way that finally makes sense to me. I've made more progress in 3 months than in 3 years.",
    achievement: "Accepted to Dream College"
  },
  {
    name: "Priya Patel",
    grade: "10th Grade", 
    avatar: "PP",
    text: "I love the quest system! It feels like playing a game but I'm actually learning. My parents are amazed by my grades.",
    achievement: "Honor Roll Student"
  }
];

const studyGroups = [
  { name: "Math Wizards", members: 127, topic: "Calculus Conquest", level: "Advanced", color: "bg-magic-blue" },
  { name: "Science Squad", members: 89, topic: "Chemistry Quest", level: "Intermediate", color: "bg-accent" },
  { name: "History Heroes", members: 156, topic: "World War Era", level: "Beginner", color: "bg-energy-orange" },
  { name: "Language Lords", members: 73, topic: "Spanish Adventure", level: "Advanced", color: "bg-quest-gold" },
];

const Community = () => {
  return (
    <section id="community" className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-magical bg-clip-text text-transparent">
            Join the StudySaga Community
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with fellow learners, share achievements, and embark on group quests together
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {communityStats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-magical transition-all duration-300 hover:scale-105">
              <CardContent className="p-6">
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Leaderboard */}
          <Card className="hover:shadow-magical transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-quest-gold" />
                Weekly Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {leaderboard.map((user, index) => (
                <div key={user.rank} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    user.rank === 1 ? 'bg-quest-gold' : 
                    user.rank === 2 ? 'bg-quest-silver' : 
                    user.rank === 3 ? 'bg-quest-bronze' : 'bg-muted'
                  }`}>
                    {user.rank}
                  </div>
                  
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary text-white font-semibold">
                      {user.avatar}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-sm text-muted-foreground">Level {user.level} • {user.xp.toLocaleString()} XP</div>
                  </div>
                  
                  <Badge className={`${user.badgeColor} text-white`}>
                    {user.badge}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Study Groups */}
          <Card className="hover:shadow-magical transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-6 h-6 text-accent" />
                Active Study Groups
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {studyGroups.map((group, index) => (
                <div key={index} className="p-4 rounded-lg border border-border hover:border-primary/50 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${group.color} rounded-lg flex items-center justify-center`}>
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">{group.name}</div>
                        <div className="text-sm text-muted-foreground">{group.topic}</div>
                      </div>
                    </div>
                    <Badge variant="outline">{group.level}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{group.members} members</span>
                    <Button variant="ghost" size="sm">Join Group</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8">Success Stories</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-magical transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar>
                      <AvatarFallback className="bg-primary text-white font-semibold">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.grade}</div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-quest-gold" />
                    <span className="text-sm font-semibold text-accent">{testimonial.achievement}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Features */}
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 mb-16">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-center mb-8">Community Features</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-magical rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Study Groups</h4>
                <p className="text-sm text-muted-foreground">Join or create groups for collaborative learning</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-quest rounded-full flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Competitions</h4>
                <p className="text-sm text-muted-foreground">Weekly challenges and leaderboards</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-progress rounded-full flex items-center justify-center mx-auto mb-3">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Help Forum</h4>
                <p className="text-sm text-muted-foreground">Get help from peers and mentors</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-magical rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Peer Support</h4>
                <p className="text-sm text-muted-foreground">Motivate and encourage each other</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Join Our Learning Adventure?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Become part of a supportive community where learning is fun, collaborative, and rewarding
          </p>
          <Button variant="magical" size="xl" className="shadow-magical hover:shadow-glow">
            <Sparkles className="w-5 h-5 mr-2" />
            Join the Community
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Community;