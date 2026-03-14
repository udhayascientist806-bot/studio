"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function ApplyPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Include pending skill input if it exists
    const finalSkills = [...skills];
    const pendingSkill = skillInput.trim();
    if (pendingSkill && !finalSkills.includes(pendingSkill)) {
      finalSkills.push(pendingSkill);
    }

    const rawInterests = formData.get("interests")?.toString() || "";
    const interests = rawInterests
      .split(",")
      .map(i => i.trim())
      .filter(i => i.length > 0);

    const data = {
      name: formData.get("name")?.toString() || "User",
      email: formData.get("email")?.toString() || "",
      cgpa: formData.get("cgpa")?.toString() || "",
      location: formData.get("location")?.toString() || "",
      interests: interests,
      skills: finalSkills
    };

    if (finalSkills.length === 0) {
      toast({
        title: "Skills Missing",
        description: "Please add at least one skill to get personalized recommendations.",
        variant: "destructive"
      });
      return;
    }

    // Save to session storage for results page to pick up
    sessionStorage.setItem("student_profile", JSON.stringify(data));
    router.push("/results");
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href="/">
        <Button variant="ghost" className="mb-8 hover:bg-black/5">
          <ArrowLeft className="mr-2 size-4" /> Back to Home
        </Button>
      </Link>

      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl tech-gradient flex items-center justify-center shadow-lg shadow-black/10">
            <Zap className="text-white size-7" />
          </div>
          <div>
            <h1 className="text-4xl font-bold font-headline">Create Your Profile</h1>
            <p className="text-muted-foreground">Tell us about yourself to find your perfect match.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          <Card className="glass-panel border-black/5">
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
            <Card className="glass-panel border-black/5">
              <CardHeader>
                <CardTitle>Skillset</CardTitle>
                <CardDescription>Add your technical and soft skills below.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Skills</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {skills.map(skill => (
                      <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                        {skill}
                        <X className="size-3 cursor-pointer hover:text-destructive" onClick={() => removeSkill(skill)} />
                      </Badge>
                    ))}
                  </div>
                  <Input 
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleAddSkill}
                    placeholder="Type skill and press Enter"
                    className="bg-background/50"
                  />
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full tech-gradient shadow-xl shadow-black/10 h-14 text-lg">
              Find My Recommendations
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
