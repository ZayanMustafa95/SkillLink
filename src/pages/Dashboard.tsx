import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import { Card } from "@/components/ui/card";
import { Brain, TrendingUp } from "lucide-react";

const mockJobs = [
  {
    title: "Frontend Developer Intern",
    company: "TechStart Inc.",
    location: "Remote",
    type: "Part-time",
    salary: "$20-25/hr",
    description: "Join our dynamic team to build modern web applications using React and TypeScript. Perfect for students looking to gain real-world experience.",
    tags: ["React", "TypeScript", "UI/UX"],
    matchScore: 95
  },
  {
    title: "Marketing Assistant",
    company: "GrowthLabs",
    location: "New York, NY",
    type: "Internship",
    salary: "$18/hr",
    description: "Help us create compelling marketing campaigns and analyze market trends. Great opportunity to learn digital marketing fundamentals.",
    tags: ["Marketing", "Social Media", "Analytics"],
    matchScore: 88
  },
  {
    title: "Data Analysis Intern",
    company: "DataCorp Solutions",
    location: "San Francisco, CA",
    type: "Part-time",
    salary: "$22-28/hr",
    description: "Work with large datasets and help derive insights that drive business decisions. Experience with Python preferred.",
    tags: ["Python", "Data Science", "SQL"],
    matchScore: 82
  },
  {
    title: "UX Design Intern",
    company: "Creative Studios",
    location: "Remote",
    type: "Internship",
    salary: "$19/hr",
    description: "Collaborate with our design team to create user-friendly interfaces and conduct user research for our products.",
    tags: ["Figma", "User Research", "Prototyping"],
    matchScore: 78
  }
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Your Opportunities</h1>
            <p className="text-muted-foreground text-lg">
              AI-curated jobs matching your skills and availability
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 gradient-card border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
                  <Brain className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-3xl font-bold">12</div>
                  <div className="text-sm text-muted-foreground">Recommended for You</div>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 gradient-card border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <div className="text-3xl font-bold">5</div>
                  <div className="text-sm text-muted-foreground">Applications Sent</div>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 gradient-card border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                  <svg className="w-6 h-6 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-3xl font-bold">2</div>
                  <div className="text-sm text-muted-foreground">Interviews Scheduled</div>
                </div>
              </div>
            </Card>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold">AI Recommended Jobs</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {mockJobs.map((job, index) => (
                <JobCard key={index} {...job} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
