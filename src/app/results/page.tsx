"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { InternshipCard } from "@/components/internship-card";
import { matchStudentToInternships, MatchResult } from "@/lib/matching-engine";
import { ArrowLeft, Sparkles, RefreshCcw, LayoutDashboard, BrainCircuit, AlertTriangle, Lightbulb, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { analyzeSkillGaps, AnalyzeSkillGapsOutput } from "@/ai/flows/analyze-skill-gaps";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SettingsDialog } from "@/components/settings-dialog";

export default function ResultsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<MatchResult[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<MatchResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeSkillGapsOutput | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  useEffect(() => {
    const savedProfile = sessionStorage.getItem("student_profile");
    if (!savedProfile) {
      router.push("/apply");
      return;
    }
    
    try {
      const data = JSON.parse(savedProfile);
      setProfile(data);
      const matches = matchStudentToInternships(
        data.skills || [], 
        data.interests || [], 
        data.location || ""
      );
      setRecommendations(matches);
    } catch (error) {
      console.error("Failed to load profile data", error);
      router.push("/apply");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const handleAnalyzeSkillGap = async (match: MatchResult) => {
    setSelectedMatch(match);
    setIsModalOpen(true);
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setAnalysisError(null);

    // Check for user-provided API key
    const customApiKey = localStorage.getItem("user_gemini_api_key") || undefined;

    try {
      const result = await analyzeSkillGaps({
        studentSkills: profile.skills || [],
        requiredSkills: match.requiredSkills,
        internshipRole: match.role,
        userApiKey: customApiKey
      });
      setAnalysisResult(result);
    } catch (error: any) {
      console.error("Analysis failed", error);
      setAnalysisError(error.message || "Failed to generate analysis. This may be due to a temporary service interruption. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-32 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="size-12 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse font-medium">Curating your recommendations...</p>
      </div>
    );
  }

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
          <p className="text-muted-foreground">Based on your background and {profile.skills?.length || 0} identified skills.</p>
        </div>
        <div className="flex items-center gap-3">
          <SettingsDialog />
          <Link href="/apply">
            <Button variant="outline" className="border-black/10 hover:bg-black/5">
              <RefreshCcw className="mr-2 size-4" /> Update Profile
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="hover:bg-black/5">
              <ArrowLeft className="mr-2 size-4" /> Exit
            </Button>
          </Link>
        </div>
      </div>

      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendations.map((match) => (
            <InternshipCard 
              key={match.id} 
              match={match} 
              onAnalyze={handleAnalyzeSkillGap}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed">
          <p className="text-xl font-medium mb-4">No perfect matches found just yet.</p>
          <Link href="/apply">
            <Button variant="outline">Try adjusting your skills or location</Button>
          </Link>
        </div>
      )}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl glass-panel border-black/10 text-foreground">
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
            ) : analysisError ? (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Analysis Error</AlertTitle>
                <AlertDescription>
                  {analysisError}
                  <div className="mt-4 flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => selectedMatch && handleAnalyzeSkillGap(selectedMatch)}
                    >
                      Retry Analysis
                    </Button>
                    <SettingsDialog />
                  </div>
                </AlertDescription>
              </Alert>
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
                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                      <Lightbulb className="size-4" /> Suggested for Growth
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.suggestedSkills.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-md text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-center py-10 text-muted-foreground">Initializing analysis...</p>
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
