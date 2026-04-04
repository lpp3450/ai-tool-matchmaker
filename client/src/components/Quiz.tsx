import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Goal, Persona, Priority, calculateMatches, Tool } from "@/lib/data";
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles, Shield, Zap, BookOpen, Search, Palette, Presentation, Database, Briefcase, Building, GraduationCap, Users, Rocket, Store, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import Results from "./Results";

type Step = "goal" | "persona" | "priorities" | "email" | "results";

const GOALS: { id: Goal; icon: React.ReactNode; label: string }[] = [
  { id: "Write/Edit", icon: <BookOpen className="w-6 h-6" />, label: "Write or Edit Text" },
  { id: "Research", icon: <Search className="w-6 h-6" />, label: "Research Topics" },
  { id: "Analyze Documents", icon: <Database className="w-6 h-6" />, label: "Analyze Documents" },
  { id: "Manage Data/Viz", icon: <Zap className="w-6 h-6" />, label: "Manage Data & Viz" },
  { id: "Automate Work", icon: <Rocket className="w-6 h-6" />, label: "Automate Workflows" },
  { id: "Brainstorm", icon: <Sparkles className="w-6 h-6" />, label: "Brainstorm Ideas" },
  { id: "Create Images", icon: <Palette className="w-6 h-6" />, label: "Create Images" },
  { id: "Presentations", icon: <Presentation className="w-6 h-6" />, label: "Build Presentations" },
];

const PERSONAS: { id: Persona; icon: React.ReactNode; label: string }[] = [
  { id: "Nonprofit Leader", icon: <Users className="w-6 h-6" />, label: "Nonprofit Leader" },
  { id: "Government Professional", icon: <Building className="w-6 h-6" />, label: "Government Pro" },
  { id: "Educator", icon: <GraduationCap className="w-6 h-6" />, label: "Educator" },
  { id: "Consultant", icon: <Briefcase className="w-6 h-6" />, label: "Consultant" },
  { id: "Founder", icon: <Rocket className="w-6 h-6" />, label: "Founder" },
  { id: "Small Business Owner", icon: <Store className="w-6 h-6" />, label: "Small Business Owner" },
  { id: "Employee / Professional", icon: <Briefcase className="w-6 h-6" />, label: "Employee / Professional" },
  { id: "Student / Individual", icon: <GraduationCap className="w-6 h-6" />, label: "Student / Individual" },
];

const PRIORITIES: { id: Priority; icon: React.ReactNode; label: string; desc: string }[] = [
  { id: "Data Privacy", icon: <Shield className="w-5 h-5" />, label: "Data Privacy", desc: "Strict security for sensitive info" },
  { id: "Easy to Use", icon: <Sparkles className="w-5 h-5" />, label: "Easy to Use", desc: "Simple interface, no coding" },
  { id: "Budget-friendly", icon: <Zap className="w-5 h-5" />, label: "Budget-friendly", desc: "Free or low-cost options" },
  { id: "Long Document Support", icon: <BookOpen className="w-5 h-5" />, label: "Long Documents", desc: "Can read 100+ page PDFs" },
  { id: "Research Accuracy", icon: <Search className="w-5 h-5" />, label: "Research Accuracy", desc: "Citations and minimal hallucinations" },
  { id: "Creative Power", icon: <Palette className="w-5 h-5" />, label: "Creative Power", desc: "High-quality writing and ideation" },
];

export default function Quiz() {
  const [step, setStep] = useState<Step>("goal");
  const [goal, setGoal] = useState<Goal | null>(null);
  const [persona, setPersona] = useState<Persona | null>(null);
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [email, setEmail] = useState("");
  const [results, setResults] = useState<{ bestMatch: Tool; alternates: Tool[] } | null>(null);

  const subscribeMutation = trpc.email.subscribe.useMutation();
  const sendResultsMutation = trpc.email.sendResults.useMutation();

  // Helper to track events using Umami (if available) or console.log
  const trackEvent = (eventName: string, eventData: Record<string, any>) => {
    if (typeof window !== "undefined" && (window as any).umami) {
      (window as any).umami.track(eventName, eventData);
    } else {
      console.log(`[Analytics] ${eventName}:`, eventData);
    }
  };

  const handleNext = async () => {
    if (step === "goal" && goal) {
      trackEvent("Goal Selected", { goal });
      setStep("persona");
    }
    else if (step === "persona" && persona) {
      trackEvent("Persona Selected", { persona });
      setStep("priorities");
    }
    else if (step === "priorities" && priorities.length > 0) {
      trackEvent("Priorities Selected", { priorities: priorities.join(", ") });
      setStep("email");
    }
    else if (step === "email") {
      const matches = calculateMatches(goal!, persona!, priorities);
      if (email) {
        trackEvent("Email Captured", { email_provided: true });
        try {
          // Save email to database
          await subscribeMutation.mutateAsync({
            email,
            goal: goal ?? undefined,
            persona: persona ?? undefined,
          });
          // Send results email
          await sendResultsMutation.mutateAsync({
            toEmail: email,
            bestMatchName: matches.bestMatch.name,
            bestMatchDescription: matches.bestMatch.description,
            bestMatchLearnMoreUrl: matches.bestMatch.learnMoreUrl ?? "https://manus.im",
            bestMatchVibeCheckUseWhen: matches.bestMatch.vibeCheck.useWhen,
            bestMatchVibeCheckSkipWhen: matches.bestMatch.vibeCheck.skipWhen,
            bestMatchBeginnerPrompt: matches.bestMatch.prompts.beginner,
            alternateNames: matches.alternates.map(t => t.name),
            goal: goal!,
            persona: persona!,
          });
          toast.success("Results sent! Check your inbox for your personalized AI match.");
        } catch (err) {
          console.error("Failed to send results email:", err);
          toast.error("Couldn't send email, but your results are ready below!");
        }
      } else {
        trackEvent("Email Skipped", { email_provided: false });
      }
      setResults(matches);
      setStep("results");
    }
  };

  const handleBack = () => {
    if (step === "persona") setStep("goal");
    else if (step === "priorities") setStep("persona");
    else if (step === "email") setStep("priorities");
    else if (step === "results") setStep("email");
  };

  const togglePriority = (p: Priority) => {
    if (priorities.includes(p)) {
      setPriorities(priorities.filter(item => item !== p));
    } else if (priorities.length < 3) {
      setPriorities([...priorities, p]);
    }
  };

  const resetQuiz = () => {
    setGoal(null);
    setPersona(null);
    setPriorities([]);
    setEmail("");
    setResults(null);
    setStep("goal");
  };

  if (step === "results" && results && goal) {
    return <Results results={results} goal={goal} onReset={resetQuiz} />;
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm font-medium text-muted-foreground mb-2">
          <span className={step === "goal" ? "text-primary" : ""}>1. Goal</span>
          <span className={step === "persona" ? "text-primary" : ""}>2. Role</span>
          <span className={step === "priorities" ? "text-primary" : ""}>3. Priorities</span>
          <span className={step === "email" ? "text-primary" : ""}>4. Results</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: "25%" }}
            animate={{ 
              width: step === "goal" ? "25%" : step === "persona" ? "50%" : step === "priorities" ? "75%" : "100%" 
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-border shadow-sm overflow-hidden">
            <CardContent className="p-6 sm:p-10">
              
              {/* Step 1: Goal */}
              {step === "goal" && (
                <div className="space-y-8">
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-serif font-semibold text-foreground">What are you trying to do?</h2>
                    <p className="text-muted-foreground text-lg">Select your primary objective to find the right tool.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {GOALS.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => setGoal(g.id)}
                        className={`flex items-center p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                          goal === g.id 
                            ? "border-primary bg-primary/5 shadow-sm" 
                            : "border-border hover:border-primary/30 hover:bg-secondary/50"
                        }`}
                      >
                        <div className={`p-3 rounded-lg mr-4 ${goal === g.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                          {g.icon}
                        </div>
                        <span className="font-medium text-lg">{g.label}</span>
                        {goal === g.id && <CheckCircle2 className="ml-auto text-primary w-6 h-6" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Persona */}
              {step === "persona" && (
                <div className="space-y-8">
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-serif font-semibold text-foreground">What best describes you?</h2>
                    <p className="text-muted-foreground text-lg">This helps us filter for security, budget, and ease of use.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PERSONAS.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPersona(p.id)}
                        className={`flex items-center p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                          persona === p.id 
                            ? "border-primary bg-primary/5 shadow-sm" 
                            : "border-border hover:border-primary/30 hover:bg-secondary/50"
                        }`}
                      >
                        <div className={`p-3 rounded-lg mr-4 ${persona === p.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                          {p.icon}
                        </div>
                        <span className="font-medium text-lg">{p.label}</span>
                        {persona === p.id && <CheckCircle2 className="ml-auto text-primary w-6 h-6" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Priorities */}
              {step === "priorities" && (
                <div className="space-y-8">
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl font-serif font-semibold text-foreground">What matters most?</h2>
                    <p className="text-muted-foreground text-lg">Select up to 3 priorities to refine your match.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PRIORITIES.map((p) => {
                      const isSelected = priorities.includes(p.id);
                      const isDisabled = !isSelected && priorities.length >= 3;
                      
                      return (
                        <button
                          key={p.id}
                          onClick={() => togglePriority(p.id)}
                          disabled={isDisabled}
                          className={`flex items-start p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                            isSelected 
                              ? "border-primary bg-primary/5 shadow-sm" 
                              : isDisabled
                                ? "border-border/50 opacity-50 cursor-not-allowed"
                                : "border-border hover:border-primary/30 hover:bg-secondary/50"
                          }`}
                        >
                          <div className="mt-1 mr-4">
                            <Checkbox 
                              checked={isSelected} 
                              disabled={isDisabled}
                              className={isSelected ? "border-primary bg-primary text-primary-foreground" : ""}
                            />
                          </div>
                          <div>
                            <div className="flex items-center font-medium text-lg mb-1">
                              <span className={`mr-2 ${isSelected ? "text-primary" : "text-muted-foreground"}`}>
                                {p.icon}
                              </span>
                              {p.label}
                            </div>
                            <p className="text-sm text-muted-foreground">{p.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  
                  <div className="text-center text-sm font-medium text-muted-foreground">
                    {priorities.length}/3 selected
                  </div>
                </div>
              )}

              {/* Step 4: Email Capture */}
              {step === "email" && (
                <div className="space-y-8">
                  <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
                      <Mail className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-serif font-semibold text-foreground">Your matches are ready!</h2>
                    <p className="text-muted-foreground text-lg max-w-md mx-auto">
                      Where should we send your personalized AI tool recommendations and Dr. Lu's weekly strategy tips?
                    </p>
                  </div>
                  
                  <div className="max-w-md mx-auto space-y-4">
                    <div className="space-y-2">
                      <Input 
                        type="email" 
                        placeholder="Enter your email address" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-14 text-lg px-4 rounded-xl border-2 focus-visible:ring-primary"
                      />
                    </div>
                    <p className="text-xs text-center text-muted-foreground">
                      Join Dr. Lutheria Peters' (Dr. Lu) newsletter. No spam, just actionable AI strategies. You can unsubscribe anytime.
                    </p>
                  </div>
                </div>
              )}

            </CardContent>
            
            {/* Navigation Footer */}
            <div className="bg-secondary/30 p-6 border-t border-border flex justify-between items-center">
              {step !== "goal" ? (
                <Button variant="outline" onClick={handleBack} className="text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
              ) : (
                <div></div> // Spacer
              )}
              
              <Button 
                onClick={handleNext} 
                disabled={
                  (step === "goal" && !goal) || 
                  (step === "persona" && !persona) || 
                  (step === "priorities" && priorities.length === 0)
                }
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg rounded-xl shadow-sm"
              >
                {step === "email" ? (email ? "See My Matches" : "Skip & See Matches") : "Continue"} <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
