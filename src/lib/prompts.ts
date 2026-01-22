import type { Prompt } from './types';

export const prompts: Prompt[] = [
  // Deep Research
  {
    id: 'deep-research-1',
    title: 'Deep Research Prompt',
    category: 'research',
    content: `Conduct deep research on [COMPANY NAME], a [INDUSTRY] company applying for credit.

Research the following areas:
1. Company background, history, and ownership structure
2. Key executives and their professional history
3. Industry trends and market position
4. Recent news, press releases, and public filings
5. Competitors and competitive landscape
6. Any legal issues, liens, or regulatory concerns
7. Economic factors affecting their region/industry

Compile your findings into a comprehensive research document that a credit analyst can use to supplement the application materials.

Format with clear sections and cite sources where possible.`,
  },

  // System Instruction Generator
  {
    id: 'system-1',
    title: 'System Instruction Generator',
    category: 'system',
    content: `Based on the documents I've uploaded to this project, create a system instruction that will guide you in analyzing credit applications for construction companies.

The system instruction should:
1. Define your role as a credit analyst assistant
2. Reference the internal credit policy for decision criteria
3. Use the CAM examples as output format templates
4. Specify the analysis framework from the research document

Output only the system instruction text, ready to paste into Project Instructions.`,
  },

  // Exploration Queries
  {
    id: 'explore-1',
    title: 'Business Model Summary',
    category: 'exploration',
    content: 'Summarize the business model and primary revenue sources for this applicant.',
  },
  {
    id: 'explore-2',
    title: 'Debt-to-Equity Analysis',
    category: 'exploration',
    content: "What is the company's current debt-to-equity ratio and how does it compare to industry norms?",
  },
  {
    id: 'explore-3',
    title: 'DSO Calculation',
    category: 'exploration',
    content: 'Calculate the Days Sales Outstanding (DSO) from the A/R aging and explain what it indicates about collection effectiveness.',
  },
  {
    id: 'explore-4',
    title: 'Liquidity Ratios',
    category: 'exploration',
    content: 'What is the current ratio and quick ratio? Are there any liquidity concerns?',
  },
  {
    id: 'explore-5',
    title: 'Cash Flow Trends',
    category: 'exploration',
    content: 'Explain the cash flow trends over the past 3 years. Is the business generating positive operating cash flow?',
  },

  // Risk Assessment Queries
  {
    id: 'risk-1',
    title: 'Top 5 Credit Risks',
    category: 'risk',
    content: 'Based on all available information, identify the top 5 credit risk factors for this applicant.',
  },
  {
    id: 'risk-2',
    title: 'Red Flag Detection',
    category: 'risk',
    content: 'Are there any red flags in the financial statements that warrant further investigation?',
  },
  {
    id: 'risk-3',
    title: 'External Factors',
    category: 'risk',
    content: "What external factors (economic, industry, regional) could impact this company's ability to pay?",
  },
  {
    id: 'risk-4',
    title: 'Executive Character Scan',
    category: 'risk',
    content: 'Review the executive background. Are there any character or integrity concerns?',
  },
  {
    id: 'risk-5',
    title: 'Worst-Case Scenario',
    category: 'risk',
    content: "If we extended $X credit, what's the worst-case scenario and likelihood?",
  },

  // Comparison Queries
  {
    id: 'compare-1',
    title: 'Quarter-over-Quarter',
    category: 'comparison',
    content: 'Compare the Q1 financials to the Q4 financials. What has changed and what does it indicate?',
  },
  {
    id: 'compare-2',
    title: 'Updated Financials Delta',
    category: 'comparison',
    content: "I've added updated financials. What are the key differences from the original submission?",
  },
  {
    id: 'compare-3',
    title: 'Example Comparison',
    category: 'comparison',
    content: 'How does this applicant compare to the "Blue Chip Construction" example in our example CAMs?',
  },

  // Output Generation
  {
    id: 'output-1',
    title: 'Generate CAM',
    category: 'output',
    content: 'Generate a Credit Analysis Memo (CAM) for Nordic Construction following the format in our examples. Include your recommendation with supporting rationale.',
  },
  {
    id: 'output-2',
    title: 'Draft Decline Letter',
    category: 'output',
    content: 'Based on your analysis, draft a professional decline letter explaining the key concerns.',
  },
];

export function getPromptById(id: string): Prompt | undefined {
  return prompts.find((p) => p.id === id);
}

export function getPromptsByCategory(category: Prompt['category']): Prompt[] {
  return prompts.filter((p) => p.category === category);
}
