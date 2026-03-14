import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MatchResult } from "@/lib/matching-engine";
import { Building2, MapPin, Clock, DollarSign, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InternshipCardProps {
  match: MatchResult;
  onAnalyze: (match: MatchResult) => void;
  isAnalyzing?: boolean;
}

export function InternshipCard({ match, onAnalyze, isAnalyzing }: InternshipCardProps) {
  return (
    <Card className="glass-panel overflow-hidden transition-all duration-300 hover:border-primary/50 group animate-fade-in">
      <CardHeader className="relative">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className="border-primary/30 text-primary">
            Match Score
          </Badge>
          <span className="text-2xl font-bold text-primary">{match.score}%</span>
        </div>
        <CardTitle className="text-xl group-hover:text-secondary transition-colors font-headline">
          {match.role}
        </CardTitle>
        <CardDescription className="flex items-center gap-1.5 text-muted-foreground">
          <Building2 className="size-4" />
          {match.company}
        </CardDescription>
        <Progress value={match.score} className="h-1.5 mt-4 bg-muted" />
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-accent" />
            <span>{match.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-accent" />
            <span>{match.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="size-4 text-accent" />
            <span>{match.stipend}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Required Skills</p>
          <div className="flex flex-wrap gap-1.5">
            {match.requiredSkills.map(skill => (
              <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary-foreground border-none text-[10px]">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          onClick={() => onAnalyze(match)} 
          disabled={isAnalyzing}
          className="w-full tech-gradient hover:opacity-90 transition-opacity"
        >
          {isAnalyzing ? "Processing..." : "View Skill Gap Analysis"}
          <ArrowRight className="ml-2 size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
