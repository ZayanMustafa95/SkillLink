import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Clock, DollarSign, CheckCircle2 } from "lucide-react";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  tags: string[];
  verified?: boolean;
  matchScore?: number;
}

const JobCard = ({ 
  title, 
  company, 
  location, 
  type, 
  salary, 
  description, 
  tags, 
  verified = true,
  matchScore 
}: JobCardProps) => {
  return (
    <Card className="p-6 gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
              {title}
            </h3>
            {verified && (
              <CheckCircle2 className="w-5 h-5 text-primary" />
            )}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Building2 className="w-4 h-4" />
            <span className="font-medium">{company}</span>
          </div>
        </div>
        
        {matchScore && (
          <div className="flex flex-col items-end">
            <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
              {matchScore}%
            </div>
            <span className="text-xs text-muted-foreground">Match</span>
          </div>
        )}
      </div>
      
      <p className="text-muted-foreground mb-4 line-clamp-2">
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>
      
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{type}</span>
        </div>
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4" />
          <span>{salary}</span>
        </div>
      </div>
      
      <div className="flex gap-2">
        <Button className="flex-1 gradient-primary">Apply Now</Button>
        <Button variant="outline">Save</Button>
      </div>
    </Card>
  );
};

export default JobCard;
