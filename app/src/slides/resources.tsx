import { motion } from 'framer-motion';
import { Download, FileSpreadsheet, FileText, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ResourcesSlide() {
  const resources = [
    { name: 'Nordic Financials (Clean)', type: 'spreadsheet', file: 'nordic-financials-clean.xlsx' },
    { name: 'Nordic Financials (Wonky)', type: 'spreadsheet', file: 'nordic-financials-wonky.xlsx' },
    { name: 'Deep Research Document', type: 'pdf', file: 'project-nordic-deep-research.pdf' },
    { name: 'Intake Application', type: 'pdf', file: 'nordic-intake-application.pdf' },
    { name: 'Golden CAM - Approval', type: 'pdf', file: 'golden-cam-perfect-pass.pdf' },
    { name: 'Golden CAM - Decline', type: 'pdf', file: 'golden-cam-hard-decline.pdf' },
    { name: 'Internal Credit Policy', type: 'pdf', file: 'internal-credit-policy.pdf' },
    { name: 'Prompt Patterns Handout', type: 'pdf', file: 'homework-prompt-patterns.pdf' },
  ];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4"
      >
        Download Resources
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 md:mb-8"
      >
        All materials available in Google Drive
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
        {resources.map((resource, index) => (
          <motion.div
            key={resource.file}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 md:p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer"
          >
            {resource.type === 'spreadsheet' ? (
              <FileSpreadsheet className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 shrink-0" />
            ) : (
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 shrink-0" />
            )}
            <span className="flex-1 text-xs sm:text-sm font-medium truncate">{resource.name}</span>
            <Download className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground shrink-0" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 sm:mt-6 md:mt-8 flex justify-center"
      >
        <Button size="default" className="gap-2 text-sm sm:text-base">
          <ExternalLink className="w-4 h-4" />
          <span className="hidden sm:inline">Open Google Drive Folder</span>
          <span className="sm:hidden">Open Drive</span>
        </Button>
      </motion.div>
    </div>
  );
}
