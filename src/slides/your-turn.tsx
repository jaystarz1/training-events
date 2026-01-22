import { motion } from 'framer-motion';
import { Rocket, Clock, HelpCircle } from 'lucide-react';

export function YourTurnSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Rocket className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-purple-600 dark:text-purple-400 mx-auto mb-4 sm:mb-6 md:mb-8" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 md:mb-6"
      >
        Your Turn!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 md:mb-12 max-w-2xl px-4"
      >
        Now replicate what we just built. Use the same documents or bring your own.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-2xl w-full px-4"
      >
        <div className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted flex flex-col items-center">
          <Clock className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-blue-600 dark:text-blue-400 mb-2 sm:mb-3 md:mb-4" />
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Take Your Time</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Work through the steps at your own pace
          </p>
        </div>
        <div className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted flex flex-col items-center">
          <HelpCircle className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-green-600 dark:text-green-400 mb-2 sm:mb-3 md:mb-4" />
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Ask Questions</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Raise your hand - I'll come help
          </p>
        </div>
      </motion.div>
    </div>
  );
}
