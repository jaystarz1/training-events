import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Copy, Check, ExternalLink, FileText, FileSpreadsheet } from 'lucide-react';
import { toast } from 'sonner';
import type { Prompt } from '@/lib/types';

interface Resource {
  name: string;
  url: string;
  type?: 'doc' | 'spreadsheet';
}

interface StepSlideProps {
  step: number;
  title: string;
  description: string;
  prompts?: Prompt[];
  resources?: Resource[];
}

function PromptCard({ prompt, index }: { prompt: Prompt; index: number }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1 }}
      className="bg-card border rounded-lg p-4 shadow-sm flex flex-col max-h-full"
    >
      <div className="flex items-start justify-between gap-3 mb-2 shrink-0">
        <h4 className="font-semibold text-sm sm:text-base">{prompt.title}</h4>
        <button
          onClick={handleCopy}
          className="shrink-0 p-2 rounded-md hover:bg-muted transition-colors"
          title="Copy prompt"
          aria-label={`Copy ${prompt.title} to clipboard`}
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-600" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>
      <pre className="text-xs sm:text-sm whitespace-pre-wrap bg-muted p-3 rounded-md font-mono text-foreground/80 overflow-y-auto flex-1 min-h-0">
        {prompt.content}
      </pre>
    </motion.div>
  );
}

function ResourceLink({ resource, index }: { resource: Resource; index: number }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(resource.url);
    setCopied(true);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="flex items-center gap-3 p-3 sm:p-4 rounded-lg bg-muted"
    >
      {resource.type === 'spreadsheet' ? (
        <FileSpreadsheet className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400 shrink-0" />
      ) : (
        <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400 shrink-0" />
      )}
      <span className="flex-1 font-medium text-sm sm:text-base">{resource.name}</span>
      <button
        onClick={handleCopy}
        className="p-2 hover:bg-background rounded transition-colors"
        title="Copy link"
      >
        {copied ? (
          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
        ) : (
          <Copy className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
        )}
      </button>
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 hover:bg-background rounded transition-colors"
        title="Open in new tab"
      >
        <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
      </a>
    </motion.div>
  );
}

export function StepSlide({ step, title, description, prompts, resources }: StepSlideProps) {
  const isSinglePrompt = prompts && prompts.length === 1;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6 shrink-0"
      >
        <div className="flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-purple-600 text-white font-bold text-lg sm:text-xl md:text-2xl">
          {step}
        </div>
        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-muted-foreground" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4 shrink-0"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 shrink-0"
      >
        {description}
      </motion.p>

      {resources && resources.length > 0 && (
        <div className="mb-4 sm:mb-6 space-y-2 sm:space-y-3 shrink-0">
          {resources.map((resource, index) => (
            <ResourceLink key={resource.url} resource={resource} index={index} />
          ))}
        </div>
      )}

      {prompts && prompts.length > 0 && (
        <div className={`flex-1 min-h-0 overflow-hidden ${isSinglePrompt ? 'flex items-center justify-center' : ''}`}>
          <div className={`h-full overflow-y-auto ${isSinglePrompt ? 'max-w-3xl w-full' : 'grid gap-4 md:grid-cols-2 content-start'}`}>
            {prompts.map((prompt, index) => (
              <PromptCard key={prompt.id} prompt={prompt} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
