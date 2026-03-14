"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { InternshipCard } from "@/components/internship-card";
import { matchStudentToInternships, MatchResult } from "@/lib/matching-engine";
import { ArrowLeft, Sparkles, RefreshCcw, LayoutDashboard, BrainCircuit, AlertTriangle, Lightbulb } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { analyzeSkillGaps, AnalyzeSkillGapsOutput } from "@/ai/flows/analyze-skill-gaps";
import { Skeleton } from "@/components/ui/skeleton";

export default function ResultsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<MatchResult[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<MatchResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeSkillGapsOutput | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const savedProfile = sessionStorage.getItem("student_profile");
    if (!savedProfile) {
      router.push("/apply");
      return;
    }
    const data = JSON.parse(savedProfile);
    setProfile(data);
    const matches = matchStudentToInternships(data.skills, data.interests, data.location);
    setRecommendations(matches);
  }, [router]);

  const handleAnalyzeSkillGap = async (match: MatchResult) => {
    setSelectedMatch(match);
    setIsModalOpen(true);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeSkillGaps({
        studentSkills: profile.skills,
        requiredSkills: match.requiredSkills,
        internshipRole: match.role
      });
      setAnalysisResult(result);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!profile) return null;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <LayoutDashboard className="size-5" />
            <span className="text-sm font-bold uppercase tracking-widest">Dashboard</span>
          </div>
          <h1 className="text-4xl font-bold font-headline">Recommended for {profile.name}</h1>
          <p className="text-muted-foreground">Based on your background and {profile.skills.length} identified skills.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/apply">
            <Button variant="outline" className="border-white/10 hover:bg-white/5">
              <RefreshCcw className="mr-2 size-4" /> Update Profile
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="hover:bg-white/5">
              <ArrowLeft className="mr-2 size-4" /> Exit
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recommendations.map((match, idx) => (
          <InternshipCard 
            key={match.id} 
            match={match} 
            onAnalyze={handleAnalyzeSkillGap}
          />
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl glass-panel border-white/10 text-foreground">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
               <div className="size-10 rounded-xl tech-gradient flex items-center justify-center">
                 <BrainCircuit className="text-white size-6" />
               </div>
               <DialogTitle className="text-2xl font-bold font-headline">Skill Gap Analysis</DialogTitle>
            </div>
            <DialogDescription className="text-muted-foreground text-md">
              Comparing your profile against <span className="text-primary font-semibold">{selectedMatch?.role}</span> at {selectedMatch?.company}.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 space-y-6">
            {isAnalyzing ? (
              <div className="space-y-4">
                <Skeleton className="h-4 w-3/4 bg-muted" />
                <Skeleton className="h-24 w-full bg-muted" />
                <Skeleton className="h-24 w-full bg-muted" />
              </div>
            ) : analysisResult ? (
              <div className="space-y-6 animate-fade-in">
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <Sparkles className="size-4 text-primary" />
                    Strategic Summary
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {analysisResult.analysisSummary}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-destructive flex items-center gap-2">
                      <AlertTriangle className="size-4" /> Missing Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.missingSkills.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-destructive/10 text-destructive border border-destructive/20 rounded-md text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                      {analysisResult.missingSkills.length === 0 && (
                        <p className="text-xs text-muted-foreground italic">You have all the core required skills!</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-secondary flex items-center gap-2">
                      <Lightbulb className="size-4" /> Suggested for Growth
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.suggestedSkills.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-md text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-center py-10 text-muted-foreground">Unable to generate analysis. Please try again.</p>
            )}
          </div>
          
          <div className="mt-8">
            <Button onClick={() => setIsModalOpen(false)} className="w-full bg-muted hover:bg-muted/80 text-foreground">
              Close Analysis
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
