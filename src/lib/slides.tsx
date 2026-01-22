import type { Slide } from './types';
import { TitleSlide } from '@/slides/title-slide';
import { WhoIAmSlide } from '@/slides/who-i-am';
import { WhatWellBuildSlide } from '@/slides/what-well-build';
import { FrameworkSlide } from '@/slides/framework';
import { ClaudeProjectSlide } from '@/slides/claude-project';
import { BuildProcessSlide } from '@/slides/build-process';
import { KeyMessageSlide } from '@/slides/key-message';
import { ScenarioSlide } from '@/slides/scenario-slide';
import { ResourcesSlide } from '@/slides/resources';
import { StepSlide } from '@/slides/step-slide';
import { ExpertVsNonExpertSlide } from '@/slides/expert-vs-non-expert';
import { CommonQuestionsSlide } from '@/slides/common-questions';
import { TroubleshootingSlide } from '@/slides/troubleshooting';
import { RecapSlide } from '@/slides/recap';
import { HomeworkSlide } from '@/slides/homework';
import { QASlide } from '@/slides/qa-slide';
import { getPromptById } from './prompts';

export const slides: Slide[] = [
  // Section 1: Intro (5 min, 3 slides)
  {
    id: 1,
    title: 'Building Your AI Credit Framework',
    section: 'intro',
    duration: 2,
    content: <TitleSlide />,
    notes: 'Welcome participants. Mention this is a hands-on build-with-me session.',
  },
  {
    id: 2,
    title: 'Who I Am',
    section: 'intro',
    duration: 1,
    content: <WhoIAmSlide />,
    notes: 'Establish credibility while setting expectations - not a credit expert.',
  },
  {
    id: 3,
    title: 'What We\'ll Build Today',
    section: 'intro',
    duration: 2,
    content: <WhatWellBuildSlide />,
    notes: 'Show the end goal - a Claude Project configured as a credit analysis assistant.',
  },

  // Section 2: Framework (10 min, 5 slides)
  {
    id: 4,
    title: 'The Framework',
    section: 'framework',
    duration: 2,
    content: <FrameworkSlide />,
    notes: 'Core concept: Your expertise + AI workflow = Framework',
  },
  {
    id: 5,
    title: 'What is a Claude Project?',
    section: 'framework',
    duration: 3,
    content: <ClaudeProjectSlide />,
    notes: 'Explain the living database concept - documents that Claude can reference.',
  },
  {
    id: 6,
    title: 'The Build Process',
    section: 'framework',
    duration: 2,
    content: <BuildProcessSlide />,
    notes: 'Overview of the 11 steps we\'ll follow.',
  },
  {
    id: 7,
    title: 'Key Message',
    section: 'framework',
    duration: 2,
    content: <KeyMessageSlide />,
    notes: 'Reinforce: Watch my framework, adapt for yours.',
  },
  {
    id: 8,
    title: 'Our Scenario',
    section: 'framework',
    duration: 2,
    content: <ScenarioSlide />,
    notes: 'Introduce the Nordic Industries case study. All fictional documents.',
  },
  {
    id: 9,
    title: 'Resources Download',
    section: 'framework',
    duration: 1,
    content: <ResourcesSlide />,
    notes: 'Share links to all materials. Give people a moment to download.',
  },

  // Section 3: Build With Me (75 min, 15 slides)
  {
    id: 10,
    title: 'Step 1: Create the Project',
    section: 'build',
    duration: 5,
    content: <StepSlide step={1} title="Create the Project" description="Open Claude.ai and create a new Project" />,
    notes: 'Walk through project creation in Claude.ai',
  },
  {
    id: 11,
    title: 'Step 2: Add the Intake',
    section: 'build',
    duration: 5,
    content: <StepSlide step={2} title="Add the Intake Application" description="Upload the Nordic credit application" resources={[
      { name: 'Credit Application', url: 'https://docs.google.com/document/d/11B46cAJyYGke6CLiOP9J29peTE1-h5Pas-YOMqxqtU0/edit', type: 'doc' }
    ]} />,
    notes: 'Upload nordic-intake-application.pdf',
  },
  {
    id: 12,
    title: 'Step 3: Add Research Document',
    section: 'build',
    duration: 5,
    content: <StepSlide step={3} title="Add the Research Document" description="Deep Research is an AI feature that searches the web, analyzes sources, and compiles comprehensive background on a company. Use the prompt below to generate one, then upload it to your project." resources={[
      { name: 'Deep Research Document', url: 'https://docs.google.com/document/d/1xfpINf-MNoC5jOpcjKZTqfDA5GQ1NSzt3TY04PNaSeE/edit', type: 'doc' }
    ]} prompts={[getPromptById('deep-research-1')!]} />,
    notes: 'Explain Deep Research feature - AI searches web and compiles background. Upload project-nordic-deep-research.pdf',
    prompts: ['deep-research-1'],
  },
  {
    id: 13,
    title: 'Step 4: Add Financials (Clean)',
    section: 'build',
    duration: 5,
    content: <StepSlide step={4} title="Add Clean Financials" description="Upload the first spreadsheet" resources={[
      { name: 'Nordic Financials (Clean)', url: 'https://docs.google.com/spreadsheets/d/1_--ElRmeznb06LdsmQiLDu1gEntj_mx3gA-uesG7w8g/edit', type: 'spreadsheet' }
    ]} />,
    notes: 'Upload nordic-financials-clean.xlsx',
  },
  {
    id: 14,
    title: 'Step 5: Add CAM Examples',
    section: 'build',
    duration: 5,
    content: <StepSlide step={5} title="Add CAM Examples" description="Upload the example CAMs and policy" resources={[
      { name: 'CAM Example - Approval', url: 'https://docs.google.com/document/d/1VL8jEN6HqDpvQpYp9ZuGE7C22kyecbSNPSKlL9V0KOI/edit', type: 'doc' },
      { name: 'CAM Example - Decline', url: 'https://docs.google.com/document/d/1-iScHUrbs5pzjZqPUBGibAU6xWOybl6DzZVwYJlm-XU/edit', type: 'doc' },
      { name: 'Internal Credit Policy', url: 'https://docs.google.com/document/d/1nwiCCcVxRj-84PnTEBglVTLyFqaI5iBajZ-DJ5ggncs/edit', type: 'doc' }
    ]} />,
    notes: 'Upload cam-example-approval.pdf, cam-example-decline.pdf, internal-credit-policy.pdf',
  },
  {
    id: 15,
    title: 'Step 6: Generate System Instruction',
    section: 'build',
    duration: 10,
    content: <StepSlide step={6} title="Generate System Instruction" description="THE KEY PROMPT - Have AI write its own instructions" prompts={[getPromptById('system-1')!]} />,
    notes: 'This is the magic step. Use the system instruction generator prompt.',
    prompts: ['system-1'],
  },
  {
    id: 16,
    title: 'Step 7: Test - Explain the Business',
    section: 'build',
    duration: 5,
    content: <StepSlide step={7} title="Test: Explain the Business" description="First exploration query" prompts={[getPromptById('explore-1')!, getPromptById('explore-2')!]} />,
    notes: 'Run exploration queries to verify the project understands the applicant.',
    prompts: ['explore-1', 'explore-2'],
  },
  {
    id: 17,
    title: 'Step 8: Test - What Risks Do You See?',
    section: 'build',
    duration: 5,
    content: <StepSlide step={8} title="Test: Risk Assessment" description="Ask about credit risks" prompts={[getPromptById('risk-1')!, getPromptById('risk-2')!]} />,
    notes: 'Demonstrate risk assessment queries.',
    prompts: ['risk-1', 'risk-2'],
  },
  {
    id: 18,
    title: 'Step 9: Add Questionable Financials',
    section: 'build',
    duration: 5,
    content: <StepSlide step={9} title="Add Problematic Financials" description="Upload the second spreadsheet with issues" resources={[
      { name: 'Nordic Financials (Questionable)', url: 'https://docs.google.com/spreadsheets/d/1RM9PY0VpXFiBU4TBXSgWd4kF-nTjbKj738GzzJuNZ30/edit', type: 'spreadsheet' }
    ]} />,
    notes: 'Upload nordic-financials-questionable.xlsx - explain the intentional issues.',
  },
  {
    id: 19,
    title: 'Step 10: Test - What Changed?',
    section: 'build',
    duration: 5,
    content: <StepSlide step={10} title="Test: Compare Financials" description="Ask AI to identify differences" prompts={[getPromptById('compare-1')!, getPromptById('compare-2')!]} />,
    notes: 'This demonstrates the comparison capability.',
    prompts: ['compare-1', 'compare-2'],
  },
  {
    id: 20,
    title: 'Step 11: Generate CAM Output',
    section: 'build',
    duration: 10,
    content: <StepSlide step={11} title="Generate the CAM" description="Produce the final deliverable" prompts={[getPromptById('output-1')!]} />,
    notes: 'Generate the Credit Analysis Memo. Review the output with participants.',
    prompts: ['output-1'],
  },
  {
    id: 21,
    title: 'Domain Expert vs Non-Expert',
    section: 'build',
    duration: 5,
    content: <ExpertVsNonExpertSlide />,
    notes: 'Show how a credit expert would interpret vs someone without expertise.',
  },
  {
    id: 22,
    title: 'FAQs',
    section: 'build',
    duration: 3,
    content: <CommonQuestionsSlide />,
    notes: 'Address FAQs about Claude Projects and usage.',
  },
  {
    id: 23,
    title: 'Troubleshooting',
    section: 'build',
    duration: 2,
    content: <TroubleshootingSlide />,
    notes: 'When AI hallucinates - how to recognize and fix.',
  },

  // Section 4: Wrap-up (10 min, 3 slides)
  {
    id: 24,
    title: 'Recap: What We Built',
    section: 'wrapup',
    duration: 3,
    content: <RecapSlide />,
    notes: 'Summarize the workflow and key learnings.',
  },
  {
    id: 25,
    title: 'Homework: Prompt Patterns',
    section: 'wrapup',
    duration: 3,
    content: <HomeworkSlide />,
    notes: 'Point to the handout with all prompts.',
  },
  {
    id: 26,
    title: 'Q&A',
    section: 'wrapup',
    duration: 4,
    content: <QASlide />,
    notes: 'Open floor for questions.',
  },
];

export function getSlideById(id: number): Slide | undefined {
  return slides.find((s) => s.id === id);
}

export function getSlidesBySection(section: Slide['section']): Slide[] {
  return slides.filter((s) => s.section === section);
}
