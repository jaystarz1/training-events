import { motion } from 'framer-motion';
import { Shield, Bot, PenTool, AlertCircle } from 'lucide-react';

export function WhoIAmSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8"
      >
        Who I Am
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-lg bg-muted"
        >
          <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1">Background</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              Retired Army officer after 30 years of service. Came to AI from a writing background.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-lg bg-muted"
        >
          <Bot className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1">AI Experience</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              3+ years with generative AI since ChatGPT launched in November 2022. I build apps, teach Gen AI, and run a community focused on Claude Code.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-lg bg-muted"
        >
          <PenTool className="w-6 h-6 sm:w-7 sm:h-7 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1">My Specialty</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              High-quality written outputs. While others focus on images, video, or voice - I specialize in producing professional written content.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800"
        >
          <AlertCircle className="w-6 h-6 sm:w-7 sm:h-7 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1 text-orange-800 dark:text-orange-200">Not a Credit Analyst</h3>
            <p className="text-orange-700 dark:text-orange-300 text-sm sm:text-base">
              I don't have your domain expertise. That's the point - you bring the knowledge, I show you the framework.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
