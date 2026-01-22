export type Section = 'intro' | 'framework' | 'build' | 'wrapup';

export interface Slide {
  id: number;
  title: string;
  section: Section;
  duration: number; // recommended minutes
  content: React.ReactNode;
  notes?: string; // presenter notes
  prompts?: string[]; // prompt IDs to show
}

export interface Prompt {
  id: string;
  title: string;
  category: 'research' | 'system' | 'exploration' | 'risk' | 'comparison' | 'output';
  content: string;
}

export const SECTION_CONFIG: Record<Section, { label: string; color: string; totalMinutes: number }> = {
  intro: { label: 'Intro', color: 'bg-blue-500', totalMinutes: 5 },
  framework: { label: 'Framework', color: 'bg-green-500', totalMinutes: 10 },
  build: { label: 'Build With Me', color: 'bg-purple-500', totalMinutes: 75 },
  wrapup: { label: 'Wrap-up', color: 'bg-orange-500', totalMinutes: 10 },
};
