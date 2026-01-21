import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface StepSlideProps {
  step: number;
  title: string;
  description: string;
}

export function StepSlide({ step, title, description }: StepSlideProps) {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6"
      >
        <div className="flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-purple-600 text-white font-bold text-lg sm:text-xl md:text-2xl">
          {step}
        </div>
        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-muted-foreground" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 md:mb-8"
      >
        {description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex-1 flex items-center justify-center min-h-[200px] sm:min-h-[300px]"
      >
        <div className="w-full max-w-4xl h-48 sm:h-64 md:h-80 lg:h-96 rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
          <p className="text-muted-foreground text-sm sm:text-base">
            Live demo area - screen share here
          </p>
        </div>
      </motion.div>
    </div>
  );
}
