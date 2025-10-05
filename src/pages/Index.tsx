import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { motion } from "framer-motion";


const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How SkillLink Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to bridge the gap between education and career
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center gradient-card border-border/50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow text-2xl font-bold text-primary-foreground">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">For Students: Create Profile</h3>
              <p className="text-muted-foreground">
                Sign up and tell us about your skills, interests, and availability. Our AI learns what opportunities match your goals.
              </p>
            </Card>
            
            <Card className="p-8 text-center gradient-card border-border/50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow text-2xl font-bold text-primary-foreground">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">For Companies: Post Jobs</h3>
              <p className="text-muted-foreground">
                Verified companies post internships and part-time roles. Share what you're looking for and reach motivated students.
              </p>
            </Card>
            
            <Card className="p-8 text-center gradient-card border-border/50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow text-2xl font-bold text-primary-foreground">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">AI Matches & Connect</h3>
              <p className="text-muted-foreground">
                Our AI recommends the best-fit opportunities to students and qualified candidates to companies. Connect seamlessly!
              </p>
            </Card>
          </div>
        </div>
      </section>
      
       <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute -top-10 -left-20 w-72 h-72 bg-primary/20 blur-3xl rounded-full animate-float-slow"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full animate-pulse-slow"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="container mx-auto max-w-4xl relative z-10"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 120 }}
        >
          <Card className="relative p-12 text-center gradient-primary border-0 shadow-glow overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10 opacity-0 hover:opacity-100 transition-opacity duration-700 animate-shine"></div>

            <h2 className="text-4xl font-bold text-primary-foreground mb-4">
              Ready to Launch Your Career?
            </h2>

            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of students finding meaningful work and companies discovering exceptional talent.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button
                  size="lg"
                  variant="secondary"
                  className="group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Get Started as Student
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </Button>
              </Link>

              <Link to="/post-job">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:shadow-md transition-all duration-300 bg-transparent"
                >
                  Post Jobs as Company
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </section>  
      
      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center text-muted-foreground">
            <p className="font-medium mb-2">© 2025 SkillLink. Empowering students, one opportunity at a time.</p>
            <p className="text-sm">Bridging education and employment through AI-powered matching.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
