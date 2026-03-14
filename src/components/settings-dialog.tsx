"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Settings, Key, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function SettingsDialog() {
  const [apiKey, setApiKey] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const savedKey = localStorage.getItem("user_gemini_api_key");
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleSave = () => {
    const cleanKey = apiKey.trim();
    if (cleanKey) {
      localStorage.setItem("user_gemini_api_key", cleanKey);
      toast({
        title: "API Key Saved",
        description: "Your custom Gemini API key has been stored locally.",
      });
    } else {
      localStorage.removeItem("user_gemini_api_key");
      toast({
        title: "API Key Removed",
        description: "Reverting to default system configuration.",
      });
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-black/5">
          <Settings className="size-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Key className="size-5 text-primary" />
            <DialogTitle>API Configuration</DialogTitle>
          </div>
          <DialogDescription>
            Enter your Google Gemini API key to enable personalized AI analysis. 
            This key is stored only in your browser.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="api-key" className="text-right">
              Gemini API Key
            </Label>
            <Input
              id="api-key"
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="bg-background/50"
            />
          </div>
          {apiKey && (
            <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 p-2 rounded-md">
              <CheckCircle2 className="size-3" />
              Custom key configured
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleSave} className="tech-gradient w-full sm:w-auto">
            Save Configuration
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
