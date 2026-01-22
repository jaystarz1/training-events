import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, RefreshCw, FileQuestion } from 'lucide-react';

export function TroubleshootingSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8"
      >
        When AI Hallucinates
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3 md:mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 dark:text-yellow-400" />
            Signs of Hallucination
          </h3>
          <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">!</span>
              <span>Confident statements about numbers not in your docs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">!</span>
              <span>Industry "facts" that feel generic or off</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">!</span>
              <span>Names or dates that don't match your files</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">!</span>
              <span>Recommendations without citing your documents</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3 md:mb-4 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400" />
            How to Fix It
          </h3>
          <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
            <li className="flex items-start gap-2">
              <RefreshCw className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span><strong>Regenerate:</strong> Click regenerate for a fresh response</span>
            </li>
            <li className="flex items-start gap-2">
              <FileQuestion className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span><strong>Cite sources:</strong> Ask "Show me where in the documents you found this"</span>
            </li>
            <li className="flex items-start gap-2">
              <RefreshCw className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span><strong>Be specific:</strong> Re-ask with more constraints</span>
            </li>
            <li className="flex items-start gap-2">
              <FileQuestion className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span><strong>Challenge:</strong> "Are you sure? Double-check the financials."</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 sm:mt-6 md:mt-8 p-3 sm:p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
      >
        <p className="text-blue-800 dark:text-blue-200 text-sm sm:text-base">
          <strong>Remember:</strong> AI makes confident-sounding errors.
          Your expertise is the verification layer.
        </p>
      </motion.div>
    </div>
  );
}
