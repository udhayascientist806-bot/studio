"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ArrowLeft, Loader2, UploadCloud, X } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { extractResumeSkills } from "@/ai/flows/extract-resume-skills";

export default function ApplyPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [resumeText, setResumeText] = useState("");

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleProcessResume = async () => {
    if (!resumeText.trim()) {
      toast({
        title: "Input required",
        description: "Please paste your resume text first.",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    try {
      const result = await extractResumeSkills({ resumeText });
      if (result.skills) {
        // Merge extracted skills with existing ones
        const uniqueSkills = Array.from(new Set([...skills, ...result.skills]));
        setSkills(uniqueSkills);
        toast({
          title: "Skills Extracted",
          description: `Extracted ${result.skills.length} skills from your resume.`,
        });
      }
    } catch (error) {
      toast({
        title: "Extraction Error",
        description: "Could not process the resume text. Please enter skills manually.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      cgpa: formData.get("cgpa"),
      location: formData.get("location"),
      interests: formData.get("interests")?.toString().split(",").map(i => i.trim()) || [],
      skills: skills
    };

    if (skills.length === 0) {
      toast({
        title: "Wait!",
        description: "Please provide at least one skill to get recommendations.",
        variant: "destructive"
      });
      return;
    }

    // Save to session storage for results page to pick up (simulating backend handoff)
    sessionStorage.setItem("student_profile", JSON.stringify(data));
    router.push("/results");
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href="/">
        <Button variant="ghost" className="mb-8 hover:bg-white/5">
          <ArrowLeft className="mr-2 size-4" /> Back to Home
        </Button>
      </Link>

      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl tech-gradient flex items-center justify-center shadow-lg shadow-primary/20">
            <Zap className="text-white size-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold font-headline">Create Your Profile</h1>
            <p className="text-muted-foreground">Tell us about yourself to find your perfect match.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          <Card className="glass-panel border-white/10">
            <CardHeader>
              <CardTitle>Personal Details</CardTitle>
              <CardDescription>Academic and contact information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background/50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cgpa">Current CGPA</Label>
                  <Input id="cgpa" name="cgpa" type="number" step="0.01" placeholder="3.8" required className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Preferred Location</Label>
                  <Input id="location" name="location" placeholder="e.g. Remote, NY" required className="bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">Interests (Comma separated)</Label>
                <Textarea id="interests" name="interests" placeholder="AI, Cloud, UI Design" className="bg-background/50 min-h-[100px]" />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="glass-panel border-white/10">
              <CardHeader>
                <CardTitle>Skillset & Experience</CardTitle>
                <CardDescription>Enter skills or paste your resume text.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Skills</Label>
                  <div className="flex flex-wrap gap-2 min-h-[40px] p-3 border border-input rounded-md bg-background/50">
                    {skills.length === 0 && <span className="text-muted-foreground text-sm">Add skills below...</span>}
                    {skills.map(skill => (
                      <Badge key={skill} className="bg-primary/20 text-primary border-primary/20 flex items-center gap-1">
                        {skill}
                        <X className="size-3 cursor-pointer hover:text-white" onClick={() => removeSkill(skill)} />
                      </Badge>
                    ))}
                  </div>
                  <Input 
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleAddSkill}
                    placeholder="Type skill and press Enter"
                    className="bg-background/50 mt-2"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="resume">Optional: Paste Resume Text for AI Extraction</Label>
                  <Textarea 
                    id="resume" 
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your professional summary, experiences, and skills here..." 
                    className="bg-background/50 min-h-[120px] text-xs font-mono"
                  />
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="w-full border-primary/30 hover:bg-primary/10"
                    onClick={handleProcessResume}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <Loader2 className="mr-2 size-4 animate-spin" />
                    ) : (
                      <UploadCloud className="mr-2 size-4" />
                    )}
                    Extract Skills via AI
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full tech-gradient shadow-xl shadow-primary/20 h-14 text-lg">
              Find My Recommendations
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium border ${className}`}>
      {children}
    </span>
  );
}
