import { Sparkles, ShieldCheck, Zap } from "lucide-react";
import Quiz from "@/components/Quiz";

export default function Home() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      {/* Top Banner */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-sm font-medium tracking-wide">
        Find the right AI tool for the job. <span className="opacity-80 ml-2">Updated for 2026.</span>
      </div>

      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto py-4 flex items-center justify-between">
          {/* Clickable logo back to top/home */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <div className="bg-primary/10 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-serif font-bold tracking-tight">AI Tool Matchmaker</h1>
          </button>

          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              How it Works
            </button>
            <button
              onClick={() => scrollToSection("tool-library")}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              Tool Library
            </button>
            <button
              onClick={() => scrollToSection("for-enterprise")}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              For Enterprise
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">

        {/* Hero / How It Works Section */}
        <div id="how-it-works" className="text-center max-w-2xl mx-auto mb-12 space-y-4 pt-8 scroll-mt-20">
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

        {/* Quiz / Tool Library Section */}
        <div id="tool-library" className="w-full max-w-4xl mx-auto scroll-mt-24">
          <Quiz />
        </div>

      </main>

      {/* Footer / For Enterprise Section */}
      <footer id="for-enterprise" className="border-t border-border/50 bg-secondary/20 py-8 mt-auto scroll-mt-20">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p className="mb-2">© 2026 AI Tool Matchmaker. Built for mission-driven professionals.</p>
          <p className="font-medium text-foreground/80">Made by Structures110's Dr. Lutheria Peters (Dr. Lu)</p>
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
