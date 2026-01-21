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
        className="text-4xl font-bold mb-4"
      >
        Download Resources
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xl text-muted-foreground mb-8"
      >
        All materials available in Google Drive
      </motion.p>

      <div className="grid grid-cols-2 gap-4">
        {resources.map((resource, index) => (
          <motion.div
            key={resource.file}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="flex items-center gap-3 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer"
          >
            {resource.type === 'spreadsheet' ? (
              <FileSpreadsheet className="w-5 h-5 text-green-600 shrink-0" />
            ) : (
              <FileText className="w-5 h-5 text-red-600 shrink-0" />
            )}
            <span className="flex-1 text-sm font-medium">{resource.name}</span>
            <Download className="w-4 h-4 text-muted-foreground" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 flex justify-center"
      >
        <Button size="lg" className="gap-2">
          <ExternalLink className="w-4 h-4" />
          Open Google Drive Folder
        </Button>
      </motion.div>
    </div>
  );
}
