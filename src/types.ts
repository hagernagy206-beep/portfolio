export type ActiveTab = "home" | "architecture" | "interior" | "courses" | "ai-studio";

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  details: string;
  image: string;
  features?: string[];
  renderingSoftwares?: string[];
}

export interface Course {
  id: string;
  title: string;
  tagline: string;
  duration: string;
  price: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  description: string;
  highlights: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
