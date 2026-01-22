import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

export function HomeworkSlide() {
  const [copied, setCopied] = useState(false);
  const handoutUrl = 'https://docs.google.com/document/d/1U7kpcbEOQggKQcmbp5BUbkzweE6TfNofnXen7xXB9hQ/edit';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(handoutUrl);
    setCopied(true);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8"
      >
        Homework: Build Your Own
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-1 sm:mb-2">1</div>
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Pick a Use Case</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Choose one task you do repeatedly that involves analyzing documents
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-1 sm:mb-2">2</div>
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Gather Documents</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Collect examples, policies, and reference materials
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-1 sm:mb-2">3</div>
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Build & Test</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Follow the 11-step process and iterate on your prompts
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="p-4 sm:p-5 md:p-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
      >
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
          <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
          <h3 className="font-semibold text-blue-800 dark:text-blue-200 text-sm sm:text-base">Prompt Patterns Handout</h3>
        </div>
        <p className="text-blue-700 dark:text-blue-300 mb-3 sm:mb-4 text-sm sm:text-base">
          All the prompts from today's session are in your handout. Use them as templates
          for your own projects.
        </p>
        <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-100 dark:bg-blue-900/40">
          <span className="flex-1 text-blue-700 dark:text-blue-300 text-sm sm:text-base font-mono truncate">
            docs.google.com/document/d/1U7kpcbEOQggKQcmbp5BUbkzweE6TfNofnXen7xXB9hQ
          </span>
          <button
            onClick={handleCopy}
            className="shrink-0 p-2 rounded-md hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            title="Copy link"
          >
            {copied ? (
              <Check className="w-5 h-5 text-green-600" />
            ) : (
              <Copy className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
