import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 gradient-hero relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-72 h-72 bg-primary/30 blur-3xl rounded-full top-10 left-20 animate-pulse-slow"></div>
        <div className="absolute w-64 h-64 bg-blue-500/20 blur-3xl rounded-full bottom-10 right-20 animate-float-slow"></div>
      </div>

      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto max-w-6xl relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
          >
            <Sparkles className="w-4 h-4 text-primary animate-spin-slow" />
            <span className="text-sm font-medium text-primary">
              AI-Powered Career Matching
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto"
          >
            Connect Students with{" "}
            <span className="bg-gradient-to-r from-primary via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient-x">
              Perfect Opportunities
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            SkillLink bridges the gap between ambitious students and verified companies,
            using AI to match talent with the right internships and part-time roles.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link to="/dashboard">
              <Button
                size="lg"
                className="gradient-primary shadow-glow group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Explore Opportunities
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-500"></div>
              </Button>
            </Link>
            <Link to="/post-job">
              <Button size="lg" variant="outline" className="hover:shadow-lg transition-all duration-300">
                Post a Job
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="pt-8 flex flex-wrap gap-8 justify-center items-center text-sm text-muted-foreground"
          >
            {[
              "500+ Verified Companies",
              "10,000+ Active Students",
              "2,000+ Success Stories",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 hover:scale-105 transition-transform">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
