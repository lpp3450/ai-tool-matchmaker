import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tool, Goal } from "@/lib/data";
import { CheckCircle2, Copy, ExternalLink, ShieldAlert, ShieldCheck, Sparkles, RefreshCcw, Bookmark, BookmarkCheck, Calendar, GraduationCap } from "lucide-react";
import { toast } from "sonner";

interface ResultsProps {
  results: { bestMatch: Tool; alternates: Tool[] };
  goal: Goal;
  onReset: () => void;
}

export default function Results({ results, goal, onReset }: ResultsProps) {
  const [savedTools, setSavedTools] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("savedTools");
    if (saved) {
      setSavedTools(JSON.parse(saved));
    }
  }, []);

  const toggleSave = (toolId: string) => {
    let newSaved;
    if (savedTools.includes(toolId)) {
      newSaved = savedTools.filter(id => id !== toolId);
      toast.success("Removed from saved tools");
    } else {
      newSaved = [...savedTools, toolId];
      toast.success("Saved to favorites");
    }
    setSavedTools(newSaved);
    localStorage.setItem("savedTools", JSON.stringify(newSaved));
  };

  const copyPrompt = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Prompt copied to clipboard!");
  };

  const renderToolCard = (tool: Tool, isBestMatch: boolean) => {
    const isSaved = savedTools.includes(tool.id);
    
    // Dynamically replace [Goal] in prompts
    const replaceGoal = (prompt: string) => prompt.replace(/\[Goal\]/g, goal.toLowerCase());

    return (
      <Card key={tool.id} className={`relative overflow-hidden border-2 transition-all duration-300 ${isBestMatch ? "border-primary shadow-lg" : "border-border/50 hover:border-border"}`}>
        {isBestMatch && (
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-accent" />
        )}
        
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start mb-2">
            {isBestMatch ? (
              <Badge className="bg-primary text-primary-foreground hover:bg-primary/90 px-3 py-1 text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-1.5" /> Best Match
              </Badge>
            ) : (
              <Badge variant="secondary" className="text-muted-foreground">Alternate Option</Badge>
            )}
            
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => toggleSave(tool.id)}
              className={`rounded-full ${isSaved ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"}`}
            >
              {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
            </Button>
          </div>
          
          <div className="flex items-center gap-4 mt-4">
            <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center p-3 border border-border/50">
              <img src={tool.logoUrl} alt={`${tool.name} logo`} className="w-full h-full object-contain" />
            </div>
            <div>
              <CardTitle className="text-2xl font-serif">{tool.name}</CardTitle>
              <div className="flex items-center mt-1.5">
                {tool.privacyBadge === "Enterprise-ready" ? (
                  <Badge variant="outline" className="border-green-500/30 text-green-700 bg-green-500/10">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Enterprise Ready
                  </Badge>
                ) : tool.privacyBadge === "High" ? (
                  <Badge variant="outline" className="border-blue-500/30 text-blue-700 bg-blue-500/10">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" /> High Privacy
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-orange-500/30 text-orange-700 bg-orange-500/10">
                    <ShieldAlert className="w-3.5 h-3.5 mr-1" /> Basic Privacy
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <p className="text-lg text-foreground/90 leading-relaxed">{tool.description}</p>
          
          {/* Vibe Check */}
          <div className="bg-secondary/30 rounded-xl p-5 border border-border/50 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2 flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-1.5" /> Use this when...
              </h4>
              <p className="text-foreground/80">{tool.vibeCheck.useWhen}</p>
            </div>
            <div className="h-px w-full bg-border/50" />
            <div>
              <h4 className="text-sm font-bold text-destructive uppercase tracking-wider mb-2 flex items-center">
                <ShieldAlert className="w-4 h-4 mr-1.5" /> Skip this when...
              </h4>
              <p className="text-foreground/80">{tool.vibeCheck.skipWhen}</p>
            </div>
          </div>

          {/* Prompt Coach */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-lg flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-primary" /> The Prompt Coach
            </h4>
            <p className="text-sm text-muted-foreground mb-4">Copy these templates to get started with your goal: <strong className="text-foreground">{goal}</strong></p>
            
            <div className="space-y-3">
              {[
                { level: "Beginner", text: replaceGoal(tool.prompts.beginner) },
                { level: "Professional", text: replaceGoal(tool.prompts.professional) },
                { level: "Advanced", text: replaceGoal(tool.prompts.advanced) }
              ].map((prompt, idx) => (
                <div key={idx} className="group relative bg-background border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="text-xs font-medium">{prompt.level}</Badge>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 px-2 text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => copyPrompt(prompt.text)}
                    >
                      <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy
                    </Button>
                  </div>
                  <p className="text-sm text-foreground/90 font-medium leading-relaxed">"{prompt.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="bg-secondary/20 border-t border-border/50 p-6 flex flex-col sm:flex-row gap-3">
          <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href={tool.url} target="_blank" rel="noopener noreferrer">
              Try {tool.name.split(' ')[0]} <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
          <Button variant="outline" className="w-full sm:w-auto border-border hover:bg-secondary/50" asChild>
            <a href="tel:570-872-1096">
              <Calendar className="w-4 h-4 mr-2" /> Strategy Call
            </a>
          </Button>
          <Button variant="ghost" className="w-full sm:w-auto text-muted-foreground hover:text-foreground" asChild>
            <a href={tool.learnMoreUrl} target="_blank" rel="noopener noreferrer">
              <GraduationCap className="w-4 h-4 mr-2" /> Learn More
            </a>
          </Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div className="text-center space-y-4 mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-4xl font-serif font-bold text-foreground">Your AI Match Results</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Based on your goal to <strong className="text-foreground">{goal.toLowerCase()}</strong>, here are the best tools for your workflow.
        </p>
        <Button variant="outline" onClick={onReset} className="mt-4 rounded-full border-border hover:bg-secondary/50">
          <RefreshCcw className="w-4 h-4 mr-2" /> Retake Quiz
        </Button>
      </div>

      <div className="space-y-12">
        {/* Best Match */}
        <section>
          {renderToolCard(results.bestMatch, true)}
        </section>

        {/* Alternates */}
        <section className="space-y-6">
          <h3 className="text-2xl font-serif font-semibold text-foreground border-b border-border pb-2">Strong Alternatives</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.alternates.map(tool => renderToolCard(tool, false))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
