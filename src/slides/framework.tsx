import { motion } from 'framer-motion';
import { User, Plus, Cpu, Equal, Zap } from 'lucide-react';

export function FrameworkSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 md:mb-12 text-center"
      >
        The Framework
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-6 sm:mb-8 md:mb-12"
      >
        <div className="flex flex-col items-center p-3 sm:p-4 md:p-6 rounded-lg bg-blue-100 dark:bg-blue-900/30">
          <User className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-600 dark:text-blue-400 mb-1 sm:mb-2" />
          <span className="font-semibold text-sm sm:text-base text-blue-900 dark:text-blue-100">Your Expertise</span>
        </div>

        <Plus className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground rotate-90 sm:rotate-0" />

        <div className="flex flex-col items-center p-3 sm:p-4 md:p-6 rounded-lg bg-purple-100 dark:bg-purple-900/30">
          <Cpu className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-purple-600 dark:text-purple-400 mb-1 sm:mb-2" />
          <span className="font-semibold text-sm sm:text-base text-purple-900 dark:text-purple-100">AI Workflow</span>
        </div>

        <Equal className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground rotate-90 sm:rotate-0" />

        <div className="flex flex-col items-center p-3 sm:p-4 md:p-6 rounded-lg bg-green-100 dark:bg-green-900/30">
          <Zap className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-green-600 dark:text-green-400 mb-1 sm:mb-2" />
          <span className="font-semibold text-sm sm:text-base text-green-900 dark:text-green-100">Framework</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-3xl mx-auto"
      >
        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4 text-center">
          What is a Framework?
        </h3>
        <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-lg">
          <li className="flex items-start gap-2 sm:gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">+</span>
            <span>An external support structure that <strong>amplifies</strong> human capability</span>
          </li>
          <li className="flex items-start gap-2 sm:gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">+</span>
            <span>Handles heavy lifting while <strong>you provide direction</strong></span>
          </li>
          <li className="flex items-start gap-2 sm:gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">+</span>
            <span>Extends your reach <strong>without removing your expertise</strong></span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
