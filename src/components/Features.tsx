import { Card } from "@/components/ui/card";
import { Brain, Shield, TrendingUp, MessageSquare, Clock, Target } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description: "Our intelligent system recommends opportunities that align with your skills, schedule, and career goals."
  },
  {
    icon: Shield,
    title: "Verified Companies",
    description: "Every company on SkillLink is verified and vetted to ensure authentic opportunities for students."
  },
  {
    icon: TrendingUp,
    title: "Career Growth Tracker",
    description: "Monitor your progress and see how each opportunity contributes to your career development."
  },
  {
    icon: MessageSquare,
    title: "Direct Communication",
    description: "Connect seamlessly with recruiters through our built-in messaging system."
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Find roles that fit around your study schedule with our smart time management insights."
  },
  {
    icon: Target,
    title: "Personalized Dashboard",
    description: "Track applications, view recommendations, and manage your career journey in one place."
  }
];

const Features = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-primary via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient-x">
                launch your career
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help students find meaningful work and companies discover exceptional talent.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="p-6 gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 shadow-glow">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
