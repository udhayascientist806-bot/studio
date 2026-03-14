import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Target, BarChart3, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg tech-gradient flex items-center justify-center">
              <Zap className="text-white size-5" />
            </div>
            <span className="text-xl font-bold tracking-tight font-headline">InternLink AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
          </nav>
          <Link href="/apply">
            <Button variant="default" className="tech-gradient">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 pt-32 pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 text-center relative">
          <div className="hero-glow left-1/2 -translate-x-1/2 top-0" />
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/20 px-4 py-1 text-sm font-medium">
              Next-Gen Career Matching
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight font-headline">
              Bridging the gap between <br />
              <span className="text-transparent bg-clip-text tech-gradient">Skills and Opportunity</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
              InternLink AI uses advanced machine learning to match your unique profile with top-tier internships. Get personalized recommendations and actionable skill-gap analysis.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/apply" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto px-10 h-12 text-md font-semibold tech-gradient">
                  Launch Your Career <ArrowRight className="ml-2 size-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto px-10 h-12 border-primary/20 text-md hover:bg-primary/10">
                View Sample Internships
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="container mx-auto px-4 py-32">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Target className="text-primary size-6" />}
              title="Precision Matching"
              description="Our AI engine ranks internships based on your specific skills, interests, and academic performance."
            />
            <FeatureCard 
              icon={<BarChart3 className="text-secondary size-6" />}
              title="Gap Analysis"
              description="Identify exactly what skills you're missing for your dream role with our GenAI-powered analysis tool."
            />
            <FeatureCard 
              icon={<ShieldCheck className="text-accent size-6" />}
              title="Verified Partners"
              description="Access a curated database of verified internship opportunities from leading tech companies."
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-black/20 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
             <Zap className="text-primary size-5" />
             <span className="font-bold">InternLink AI</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 InternLink AI. Built for the future of talent.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass-panel p-8 rounded-2xl space-y-4 hover:border-primary/30 transition-all duration-300">
      <div className="size-12 rounded-xl bg-background flex items-center justify-center border border-white/5">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-headline">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-block rounded-full border px-3 py-1 ${className}`}>
      {children}
    </span>
  );
}
