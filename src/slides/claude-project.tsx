import { motion } from 'framer-motion';
import { FolderOpen, FileText, Settings, MessageSquare } from 'lucide-react';

export function ClaudeProjectSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8"
      >
        What is a Claude Project?
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4 md:mb-6 flex items-center gap-2">
            <FolderOpen className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
            A Living Database
          </h3>
          <ul className="space-y-2 sm:space-y-3 md:space-y-4 text-sm sm:text-base md:text-lg">
            <li className="flex items-start gap-2 sm:gap-3">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground mt-0.5 sm:mt-1 shrink-0" />
              <span>Upload documents Claude can reference in every conversation</span>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground mt-0.5 sm:mt-1 shrink-0" />
              <span>Set custom instructions that shape how Claude responds</span>
            </li>
            <li className="flex items-start gap-2 sm:gap-3">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground mt-0.5 sm:mt-1 shrink-0" />
              <span>Each chat inherits the project context automatically</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-muted rounded-lg p-4 sm:p-5 md:p-6"
        >
          <h3 className="font-semibold mb-2 sm:mb-3 md:mb-4 text-sm sm:text-base">Project Structure</h3>
          <div className="font-mono text-xs sm:text-sm space-y-1 sm:space-y-2">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Nordic Credit Analysis</span>
            </div>
            <div className="pl-4 sm:pl-6 space-y-0.5 sm:space-y-1 text-muted-foreground text-xs sm:text-sm">
              <div className="truncate">├── nordic-intake-application.pdf</div>
              <div className="truncate">├── project-nordic-deep-research.pdf</div>
              <div className="truncate">├── nordic-financials-clean.xlsx</div>
              <div className="truncate">├── nordic-financials-questionable.xlsx</div>
              <div className="truncate">├── cam-example-approval.pdf</div>
              <div className="truncate">├── cam-example-decline.pdf</div>
              <div className="truncate">├── internal-credit-policy.pdf</div>
              <div className="text-purple-600 dark:text-purple-400 truncate">└── Project Instructions</div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 sm:mt-6 md:mt-8 p-3 sm:p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700"
      >
        <p className="text-yellow-800 dark:text-yellow-200 text-sm sm:text-base">
          <strong>Key insight:</strong> The Project Instructions are the "brain" -
          they tell Claude how to use all the uploaded documents.
        </p>
      </motion.div>
    </div>
  );
}
