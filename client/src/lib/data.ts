export type Goal = 
  | "Write/Edit" 
  | "Research" 
  | "Analyze Documents" 
  | "Manage Data/Viz" 
  | "Automate Work" 
  | "Brainstorm" 
  | "Create Images" 
  | "Presentations";

export type Persona = 
  | "Nonprofit Leader" 
  | "Government Professional" 
  | "Educator" 
  | "Consultant" 
  | "Founder" 
  | "Small Business Owner"
  | "Employee / Professional"
  | "Student / Individual";

export type Priority = 
  | "Data Privacy" 
  | "Easy to Use" 
  | "Budget-friendly" 
  | "Long Document Support" 
  | "Research Accuracy" 
  | "Creative Power";

export interface Tool {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
  privacyBadge: "Basic" | "High" | "Enterprise-ready";
  vibeCheck: {
    useWhen: string;
    skipWhen: string;
  };
  prompts: {
    beginner: string;
    professional: string;
    advanced: string;
  };
  tags: string[];
  url: string;
  learnMoreUrl: string;
  // Scoring weights
  goals: Record<Goal, number>;
  personas: Record<Persona, number>;
  priorities: Record<Priority, number>;
}

export const TOOLS: Tool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT (Plus/Pro)",
    description: "The versatile all-rounder. Excellent for drafting, brainstorming, and general problem-solving.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    privacyBadge: "High",
    vibeCheck: {
      useWhen: "You need a flexible assistant for writing, coding, or general brainstorming.",
      skipWhen: "You are handling highly sensitive government data without an Enterprise agreement."
    },
    prompts: {
      beginner: "Act as an expert and help me [Goal]. Keep the tone professional but accessible.",
      professional: "I need to [Goal]. Here is the context: [Context]. Please provide a structured output with clear headings.",
      advanced: "You are a senior consultant. We need to [Goal]. Analyze the following constraints and provide a multi-step strategy, anticipating potential roadblocks."
    },
    tags: ["Writing", "Versatile", "Brainstorming"],
    url: "https://chatgpt.com",
    learnMoreUrl: "https://openai.com/chatgpt",
    goals: {
      "Write/Edit": 10,
      "Research": 7,
      "Analyze Documents": 8,
      "Manage Data/Viz": 8,
      "Automate Work": 6,
      "Brainstorm": 10,
      "Create Images": 7,
      "Presentations": 4
    },
    personas: {
      "Nonprofit Leader": 8,
      "Government Professional": 6,
      "Educator": 9,
      "Consultant": 9,
      "Founder": 10,
      "Small Business Owner": 10,
      "Employee / Professional": 9,
      "Student / Individual": 10
    },
    priorities: {
      "Data Privacy": 6,
      "Easy to Use": 9,
      "Budget-friendly": 7,
      "Long Document Support": 7,
      "Research Accuracy": 7,
      "Creative Power": 8
    }
  },
  {
    id: "claude",
    name: "Claude 3.5",
    description: "The writer's choice. Exceptional at handling massive documents, nuanced writing, and maintaining a natural tone.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Anthropic_logo.svg/512px-Anthropic_logo.svg.png",
    privacyBadge: "Enterprise-ready",
    vibeCheck: {
      useWhen: "You need to analyze 100-page reports, write empathetic copy, or require strict data privacy.",
      skipWhen: "You need to generate images or browse the live web for real-time news."
    },
    prompts: {
      beginner: "Please review this text and help me [Goal]. Make it sound natural and empathetic.",
      professional: "Analyze the attached document to help me [Goal]. Extract the key themes and present them in a bulleted summary.",
      advanced: "Act as a policy analyst. Review these three reports to [Goal]. Synthesize the conflicting viewpoints and propose a unified framework."
    },
    tags: ["Writing", "Analysis", "Secure"],
    url: "https://claude.ai",
    learnMoreUrl: "https://www.anthropic.com/claude",
    goals: {
      "Write/Edit": 10,
      "Research": 6,
      "Analyze Documents": 10,
      "Manage Data/Viz": 6,
      "Automate Work": 5,
      "Brainstorm": 8,
      "Create Images": 0,
      "Presentations": 3
    },
    personas: {
      "Nonprofit Leader": 10,
      "Government Professional": 10,
      "Educator": 9,
      "Consultant": 10,
      "Founder": 8,
      "Small Business Owner": 7,
      "Employee / Professional": 9,
      "Student / Individual": 8
    },
    priorities: {
      "Data Privacy": 10,
      "Easy to Use": 9,
      "Budget-friendly": 7,
      "Long Document Support": 10,
      "Research Accuracy": 8,
      "Creative Power": 7
    }
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    description: "The ultimate research engine. It searches the web and provides cited, accurate answers.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Perplexity_AI_logo.svg/512px-Perplexity_AI_logo.svg.png",
    privacyBadge: "Basic",
    vibeCheck: {
      useWhen: "You need to research a new topic, find statistics, or verify facts with citations.",
      skipWhen: "You need to write a creative essay or analyze your own internal, confidential documents."
    },
    prompts: {
      beginner: "Find the latest information on [Topic] to help me [Goal].",
      professional: "Conduct a literature review on [Topic] to help me [Goal]. Provide citations for all claims.",
      advanced: "Perform a deep-dive competitive analysis on [Topic] to [Goal]. Compare the top 3 approaches and cite primary sources."
    },
    tags: ["Research", "Citations", "Search"],
    url: "https://perplexity.ai",
    learnMoreUrl: "https://www.perplexity.ai/about",
    goals: {
      "Write/Edit": 4,
      "Research": 10,
      "Analyze Documents": 5,
      "Manage Data/Viz": 4,
      "Automate Work": 2,
      "Brainstorm": 6,
      "Create Images": 0,
      "Presentations": 2
    },
    personas: {
      "Nonprofit Leader": 8,
      "Government Professional": 9,
      "Educator": 10,
      "Consultant": 10,
      "Founder": 9,
      "Small Business Owner": 7,
      "Employee / Professional": 9,
      "Student / Individual": 10
    },
    priorities: {
      "Data Privacy": 5,
      "Easy to Use": 10,
      "Budget-friendly": 8,
      "Long Document Support": 4,
      "Research Accuracy": 10,
      "Creative Power": 3
    }
  },
  {
    id: "copilot",
    name: "Microsoft Copilot",
    description: "The enterprise standard. Integrates directly into Word, Excel, and PowerPoint with enterprise-grade security.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Microsoft_Copilot_Icon.svg/512px-Microsoft_Copilot_Icon.svg.png",
    privacyBadge: "Enterprise-ready",
    vibeCheck: {
      useWhen: "You already use Microsoft 365 and need AI that respects your organization's strict data governance.",
      skipWhen: "You want a standalone, highly creative brainstorming partner outside the Microsoft ecosystem."
    },
    prompts: {
      beginner: "Draft an email to the team about [Topic] to help me [Goal].",
      professional: "Based on the notes in this Word document, create a 5-slide presentation to [Goal].",
      advanced: "Analyze the data in this Excel sheet to [Goal]. Identify the top 3 trends and generate a summary report."
    },
    tags: ["Enterprise", "Office 365", "Secure"],
    url: "https://copilot.microsoft.com",
    learnMoreUrl: "https://www.microsoft.com/en-us/microsoft-copilot",
    goals: {
      "Write/Edit": 8,
      "Research": 7,
      "Analyze Documents": 8,
      "Manage Data/Viz": 9,
      "Automate Work": 7,
      "Brainstorm": 6,
      "Create Images": 6,
      "Presentations": 9
    },
    personas: {
      "Nonprofit Leader": 7,
      "Government Professional": 10,
      "Educator": 8,
      "Consultant": 8,
      "Founder": 6,
      "Small Business Owner": 6,
      "Employee / Professional": 10,
      "Student / Individual": 6
    },
    priorities: {
      "Data Privacy": 10,
      "Easy to Use": 8,
      "Budget-friendly": 5,
      "Long Document Support": 8,
      "Research Accuracy": 7,
      "Creative Power": 5
    }
  },
  {
    id: "gemini",
    name: "Google Gemini",
    description: "Google's powerhouse. Deeply integrated with Google Workspace (Docs, Drive, Gmail).",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Google_Gemini_logo.svg/512px-Google_Gemini_logo.svg.png",
    privacyBadge: "High",
    vibeCheck: {
      useWhen: "Your team lives in Google Docs/Drive and you need AI to summarize emails or draft docs quickly.",
      skipWhen: "You need the absolute highest quality nuanced writing (Claude is often preferred)."
    },
    prompts: {
      beginner: "Summarize the recent emails about [Topic] to help me [Goal].",
      professional: "Draft a project proposal in Google Docs to [Goal], using the data from our shared Drive folder.",
      advanced: "Cross-reference the Q3 data in Sheets with the project brief in Docs to [Goal]. Highlight any discrepancies."
    },
    tags: ["Google Workspace", "Integration", "Fast"],
    url: "https://gemini.google.com",
    learnMoreUrl: "https://gemini.google.com/advanced",
    goals: {
      "Write/Edit": 8,
      "Research": 8,
      "Analyze Documents": 7,
      "Manage Data/Viz": 8,
      "Automate Work": 6,
      "Brainstorm": 7,
      "Create Images": 5,
      "Presentations": 7
    },
    personas: {
      "Nonprofit Leader": 9,
      "Government Professional": 6,
      "Educator": 10,
      "Consultant": 7,
      "Founder": 9,
      "Small Business Owner": 9,
      "Employee / Professional": 8,
      "Student / Individual": 9
    },
    priorities: {
      "Data Privacy": 7,
      "Easy to Use": 9,
      "Budget-friendly": 8,
      "Long Document Support": 7,
      "Research Accuracy": 7,
      "Creative Power": 6
    }
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    description: "Your personalized AI research assistant. It only knows what you upload, making it incredibly accurate for your specific documents.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/512px-Google_%22G%22_logo.svg.png",
    privacyBadge: "High",
    vibeCheck: {
      useWhen: "You have a folder full of PDFs, transcripts, or notes and need to synthesize them without hallucinations.",
      skipWhen: "You need to search the live web or write a creative story from scratch."
    },
    prompts: {
      beginner: "Based on the uploaded documents, what are the main points regarding [Topic] to help me [Goal]?",
      professional: "Create a study guide or briefing document from these sources to [Goal]. Include a glossary of terms.",
      advanced: "Generate an 'Audio Overview' (podcast) discussing the conflicting arguments in these 5 research papers to [Goal]."
    },
    tags: ["Synthesis", "No Hallucinations", "Study"],
    url: "https://notebooklm.google.com",
    learnMoreUrl: "https://notebooklm.google.com/about",
    goals: {
      "Write/Edit": 5,
      "Research": 9,
      "Analyze Documents": 10,
      "Manage Data/Viz": 4,
      "Automate Work": 2,
      "Brainstorm": 6,
      "Create Images": 0,
      "Presentations": 4
    },
    personas: {
      "Nonprofit Leader": 8,
      "Government Professional": 9,
      "Educator": 10,
      "Consultant": 9,
      "Founder": 7,
      "Small Business Owner": 5,
      "Employee / Professional": 8,
      "Student / Individual": 10
    },
    priorities: {
      "Data Privacy": 9,
      "Easy to Use": 8,
      "Budget-friendly": 10,
      "Long Document Support": 10,
      "Research Accuracy": 10,
      "Creative Power": 3
    }
  },
  {
    id: "gamma",
    name: "Gamma",
    description: "The fastest way to create beautiful presentations, documents, and webpages using AI.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Letter_g.svg/512px-Letter_g.svg.png",
    privacyBadge: "Basic",
    vibeCheck: {
      useWhen: "You need a stunning slide deck or one-pager in 5 minutes and don't want to mess with formatting.",
      skipWhen: "You need to do deep data analysis or write a 50-page technical manual."
    },
    prompts: {
      beginner: "Generate a presentation about [Topic] to help me [Goal].",
      professional: "Create a pitch deck to [Goal]. Use a professional, minimalist theme and include placeholders for financial charts.",
      advanced: "Import this text outline and transform it into an interactive webpage to [Goal]. Ensure the tone is persuasive."
    },
    tags: ["Presentations", "Design", "Fast"],
    url: "https://gamma.app",
    learnMoreUrl: "https://gamma.app/about",
    goals: {
      "Write/Edit": 4,
      "Research": 2,
      "Analyze Documents": 2,
      "Manage Data/Viz": 5,
      "Automate Work": 3,
      "Brainstorm": 5,
      "Create Images": 6,
      "Presentations": 10
    },
    personas: {
      "Nonprofit Leader": 9,
      "Government Professional": 5,
      "Educator": 8,
      "Consultant": 10,
      "Founder": 10,
      "Small Business Owner": 9,
      "Employee / Professional": 8,
      "Student / Individual": 8
    },
    priorities: {
      "Data Privacy": 4,
      "Easy to Use": 10,
      "Budget-friendly": 7,
      "Long Document Support": 2,
      "Research Accuracy": 3,
      "Creative Power": 9
    }
  },
  {
    id: "canva",
    name: "Canva Magic Studio",
    description: "AI-powered design for non-designers. Generate images, remove backgrounds, and write copy directly in your designs.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Canva_icon_2021.svg/512px-Canva_icon_2021.svg.png",
    privacyBadge: "Basic",
    vibeCheck: {
      useWhen: "You need social media graphics, flyers, or visual content and want AI to do the heavy lifting.",
      skipWhen: "You are writing long-form text or doing complex research."
    },
    prompts: {
      beginner: "Create a social media post about [Topic] to help me [Goal].",
      professional: "Generate an image of [Subject] in a [Style] style to [Goal]. Apply our brand colors.",
      advanced: "Use Magic Switch to resize this campaign graphic for all social platforms, and use Magic Write to generate the captions to [Goal]."
    },
    tags: ["Design", "Images", "Social Media"],
    url: "https://canva.com",
    learnMoreUrl: "https://www.canva.com/magic/",
    goals: {
      "Write/Edit": 4,
      "Research": 1,
      "Analyze Documents": 1,
      "Manage Data/Viz": 4,
      "Automate Work": 3,
      "Brainstorm": 5,
      "Create Images": 10,
      "Presentations": 8
    },
    personas: {
      "Nonprofit Leader": 10,
      "Government Professional": 4,
      "Educator": 9,
      "Consultant": 6,
      "Founder": 9,
      "Small Business Owner": 10,
      "Employee / Professional": 7,
      "Student / Individual": 9
    },
    priorities: {
      "Data Privacy": 4,
      "Easy to Use": 10,
      "Budget-friendly": 8,
      "Long Document Support": 1,
      "Research Accuracy": 1,
      "Creative Power": 10
    }
  },
  {
    id: "zapier",
    name: "Zapier Central / AI",
    description: "The glue of the internet. Automate workflows between thousands of apps using plain English.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Zapier_logo.svg/512px-Zapier_logo.svg.png",
    privacyBadge: "High",
    vibeCheck: {
      useWhen: "You want to stop doing repetitive tasks (like copying data from emails to spreadsheets).",
      skipWhen: "You just need to write a quick email or generate an image."
    },
    prompts: {
      beginner: "Create an automation to [Goal] when I receive an email about [Topic].",
      professional: "Build a workflow that triggers when a new lead is added to our CRM, drafts a personalized email using AI, and sends it to [Goal].",
      advanced: "Set up an AI agent in Zapier Central that monitors our support inbox, categorizes tickets by urgency, and drafts responses to [Goal]."
    },
    tags: ["Automation", "Integration", "Efficiency"],
    url: "https://zapier.com",
    learnMoreUrl: "https://zapier.com/ai",
    goals: {
      "Write/Edit": 2,
      "Research": 2,
      "Analyze Documents": 4,
      "Manage Data/Viz": 8,
      "Automate Work": 10,
      "Brainstorm": 2,
      "Create Images": 1,
      "Presentations": 1
    },
    personas: {
      "Nonprofit Leader": 7,
      "Government Professional": 5,
      "Educator": 4,
      "Consultant": 8,
      "Founder": 10,
      "Small Business Owner": 9,
      "Employee / Professional": 8,
      "Student / Individual": 4
    },
    priorities: {
      "Data Privacy": 7,
      "Easy to Use": 6,
      "Budget-friendly": 5,
      "Long Document Support": 2,
      "Research Accuracy": 2,
      "Creative Power": 4
    }
  },
  {
    id: "manus",
    name: "Manus",
    description: "An autonomous AI agent that doesn't just chat, but executes complex, multi-step tasks across the web and applications.",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/M_letter.svg/512px-M_letter.svg.png",
    privacyBadge: "High",
    vibeCheck: {
      useWhen: "You have a complex, multi-step project (like 'research these 5 competitors and build a spreadsheet') and want to delegate the execution.",
      skipWhen: "You just need a quick grammar check on a single paragraph."
    },
    prompts: {
      beginner: "Please help me [Goal] by finding the top 5 options and putting them in a table.",
      professional: "I need to [Goal]. Please research the market, analyze the top competitors, and generate a comprehensive report with a summary presentation.",
      advanced: "Act as my autonomous project manager to [Goal]. Scrape these three websites for pricing data, clean the data, build a dashboard, and draft an email to the team with the insights."
    },
    tags: ["Autonomous", "Execution", "Multi-step"],
    url: "https://manus.im",
    learnMoreUrl: "https://manus.im/about",
    goals: {
      "Write/Edit": 7,
      "Research": 10,
      "Analyze Documents": 9,
      "Manage Data/Viz": 10,
      "Automate Work": 10,
      "Brainstorm": 7,
      "Create Images": 4,
      "Presentations": 6
    },
    personas: {
      "Nonprofit Leader": 8,
      "Government Professional": 7,
      "Educator": 6,
      "Consultant": 10,
      "Founder": 10,
      "Small Business Owner": 9,
      "Employee / Professional": 9,
      "Student / Individual": 5
    },
    priorities: {
      "Data Privacy": 8,
      "Easy to Use": 7,
      "Budget-friendly": 6,
      "Long Document Support": 8,
      "Research Accuracy": 9,
      "Creative Power": 6
    }
  }
];

export function calculateMatches(
  goal: Goal,
  persona: Persona,
  priorities: Priority[]
): { bestMatch: Tool; alternates: Tool[] } {
  const scoredTools = TOOLS.map(tool => {
    let score = 0;
    
    // Base score from Goal (most important)
    score += tool.goals[goal] * 3;
    
    // Score from Persona
    score += tool.personas[persona] * 1.5;
    
    // Score from Priorities
    priorities.forEach(priority => {
      score += tool.priorities[priority] * 2;
    });

    // Special logic for Government + Privacy
    if (persona === "Government Professional" && tool.privacyBadge === "Enterprise-ready") {
      score += 15; // Big boost for compliance
    }

    return { tool, score };
  });

  // Sort descending
  scoredTools.sort((a, b) => b.score - a.score);

  return {
    bestMatch: scoredTools[0].tool,
    alternates: [scoredTools[1].tool, scoredTools[2].tool]
  };
}
