import { motion } from 'framer-motion';
import { User, GraduationCap, AlertTriangle, CheckCircle } from 'lucide-react';

export function ExpertVsNonExpertSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8 text-center"
      >
        Domain Expert vs Non-Expert
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
        >
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <User className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-red-600 dark:text-red-400" />
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-red-800 dark:text-red-200">Non-Expert (Me)</h3>
          </div>
          <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-red-800 dark:text-red-200">Might accept AI output at face value</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-red-800 dark:text-red-200">Can't spot industry-specific errors</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-red-800 dark:text-red-200">Doesn't know what questions to ask</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-red-800 dark:text-red-200">May miss critical red flags</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
        >
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-green-600 dark:text-green-400" />
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-green-800 dark:text-green-200">Domain Expert (You)</h3>
          </div>
          <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-green-800 dark:text-green-200">Validates AI analysis against experience</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-green-800 dark:text-green-200">Immediately spots wrong conclusions</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-green-800 dark:text-green-200">Knows which follow-up questions matter</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 sm:mt-1 shrink-0" />
              <span className="text-green-800 dark:text-green-200">Uses AI to accelerate, not replace judgment</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 sm:mt-6 md:mt-8 p-3 sm:p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 text-center"
      >
        <p className="text-purple-800 dark:text-purple-200 text-sm sm:text-base md:text-lg font-medium">
          The framework amplifies what you already know.
          <br />
          Your expertise is the operating system.
        </p>
      </motion.div>
    </div>
  );
}
