import { Sparkles, ShieldCheck, Zap } from "lucide-react";
import Quiz from "@/components/Quiz";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      {/* Top Banner */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-sm font-medium tracking-wide">
        Find the right AI tool for the job. <span className="opacity-80 ml-2">Updated for 2026.</span>
      </div>

      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-serif font-bold tracking-tight">AI Tool Matchmaker</h1>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How it Works</a>
            <a href="#tool-library" className="hover:text-foreground transition-colors">Tool Library</a>
            <a href="#for-enterprise" className="hover:text-foreground transition-colors">For Enterprise</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        
        {/* Hero Section (Only visible when quiz is starting, handled by Quiz component layout if needed, but we'll keep it simple here) */}
        <div id="how-it-works" className="text-center max-w-2xl mx-auto mb-12 space-y-4 pt-8">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground leading-tight">
            Stop guessing. Start <span className="text-primary italic">doing.</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            Answer 3 quick questions to find the perfect AI tool for your specific workflow, role, and priorities.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm font-medium text-muted-foreground">
            <div className="flex items-center bg-secondary/50 px-3 py-1.5 rounded-full border border-border/50">
              <ShieldCheck className="w-4 h-4 mr-2 text-primary" /> Privacy First
            </div>
            <div className="flex items-center bg-secondary/50 px-3 py-1.5 rounded-full border border-border/50">
              <Zap className="w-4 h-4 mr-2 text-primary" /> 2026 Data
            </div>
            <div className="flex items-center bg-secondary/50 px-3 py-1.5 rounded-full border border-border/50">
              <Sparkles className="w-4 h-4 mr-2 text-primary" /> Expert Prompts
            </div>
          </div>
        </div>

        {/* Quiz Container */}
        <div id="tool-library" className="w-full max-w-4xl mx-auto scroll-mt-24">
          <Quiz />
        </div>

      </main>

      {/* Footer */}
      <footer id="for-enterprise" className="border-t border-border/50 bg-secondary/20 py-8 mt-auto">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p className="mb-2">© 2026 AI Tool Matchmaker. Built for mission-driven professionals.</p>
          <p className="font-medium text-foreground/80">Made by Structures 110 & Dr. Lutheria Peters (Dr. Lu)</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
