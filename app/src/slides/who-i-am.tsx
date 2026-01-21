import { motion } from 'framer-motion';
import { Wrench, Brain, AlertCircle } from 'lucide-react';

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

      <div className="grid gap-3 sm:gap-4 md:gap-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 rounded-lg bg-muted"
        >
          <Wrench className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-600 shrink-0 mt-0.5 sm:mt-1" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2">Systems Architect</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              I build AI workflows and automation systems. I understand how to make Claude
              work effectively for professional tasks.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 rounded-lg bg-muted"
        >
          <AlertCircle className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-orange-600 shrink-0 mt-0.5 sm:mt-1" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2">Not a Credit Analyst</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              I don't have your domain expertise. That's the point - you bring the knowledge,
              I show you the workflow framework.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 rounded-lg bg-muted"
        >
          <Brain className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-600 shrink-0 mt-0.5 sm:mt-1" />
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2">Teaching Transferable Skills</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              The AI methodology I'm showing you works for any domain. Watch my framework,
              adapt it for your expertise.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
