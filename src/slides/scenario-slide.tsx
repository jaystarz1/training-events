import { motion } from 'framer-motion';
import { Building2, FileText, DollarSign, Target, HelpCircle } from 'lucide-react';

export function ScenarioSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8"
      >
        Our Scenario: Nordic Industries
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 md:mb-8"
      >
        A fictional credit application we'll analyze together
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-start gap-4 p-4 sm:p-5 md:p-6 rounded-lg bg-muted"
        >
          <Building2 className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg md:text-xl mb-1">Who</h3>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
              Nordic Industries — a mid-sized manufacturing company seeking credit
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-4 p-4 sm:p-5 md:p-6 rounded-lg bg-muted"
        >
          <FileText className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg md:text-xl mb-1">What</h3>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
              Credit application, financials, research docs, and sample CAMs
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-4 p-4 sm:p-5 md:p-6 rounded-lg bg-muted"
        >
          <DollarSign className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg md:text-xl mb-1">The Ask</h3>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
              Produce a Credit Analysis Memo (CAM) recommendation
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-start gap-4 p-4 sm:p-5 md:p-6 rounded-lg bg-muted"
        >
          <Target className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg md:text-xl mb-1">Why This Scenario</h3>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
              Real-world complexity — multiple docs, financials, policy constraints
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 sm:mt-8 md:mt-10 p-4 sm:p-5 md:p-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
      >
        <div className="flex items-start gap-3 sm:gap-4">
          <HelpCircle className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <p className="text-blue-800 dark:text-blue-200 text-base sm:text-lg md:text-xl">
            <strong>Note:</strong> All documents are fictional. The workflow is what matters —
            you'll adapt this for your real cases.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
