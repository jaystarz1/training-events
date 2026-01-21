import { motion } from 'framer-motion';
import { FolderOpen, FileText, Settings, MessageSquare } from 'lucide-react';

export function ClaudeProjectSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8"
      >
        What is a Claude Project?
      </motion.h2>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <FolderOpen className="w-6 h-6 text-purple-600" />
            A Living Database
          </h3>
          <ul className="space-y-4 text-lg">
            <li className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />
              <span>Upload documents Claude can reference in every conversation</span>
            </li>
            <li className="flex items-start gap-3">
              <Settings className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />
              <span>Set custom instructions that shape how Claude responds</span>
            </li>
            <li className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-muted-foreground mt-1 shrink-0" />
              <span>Each chat inherits the project context automatically</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-muted rounded-lg p-6"
        >
          <h3 className="font-semibold mb-4">Project Structure</h3>
          <div className="font-mono text-sm space-y-2">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-4 h-4" />
              <span>Nordic Credit Analysis</span>
            </div>
            <div className="pl-6 space-y-1 text-muted-foreground">
              <div>├── nordic-intake-application.pdf</div>
              <div>├── project-nordic-deep-research.pdf</div>
              <div>├── nordic-financials-clean.xlsx</div>
              <div>├── nordic-financials-wonky.xlsx</div>
              <div>├── golden-cam-perfect-pass.pdf</div>
              <div>├── golden-cam-hard-decline.pdf</div>
              <div>├── internal-credit-policy.pdf</div>
              <div className="text-purple-600">└── Project Instructions</div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-4 rounded-lg bg-yellow-50 border border-yellow-200"
      >
        <p className="text-yellow-800">
          <strong>Key insight:</strong> The Project Instructions are the "brain" -
          they tell Claude how to use all the uploaded documents.
        </p>
      </motion.div>
    </div>
  );
}
