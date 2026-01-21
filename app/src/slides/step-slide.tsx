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
        className="flex items-center gap-4 mb-6"
      >
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-600 text-white font-bold text-2xl">
          {step}
        </div>
        <ArrowRight className="w-8 h-8 text-muted-foreground" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl font-bold mb-4"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-muted-foreground mb-8"
      >
        {description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex-1 flex items-center justify-center"
      >
        <div className="w-full max-w-4xl h-96 rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
          <p className="text-muted-foreground">
            Live demo area - screen share here
          </p>
        </div>
      </motion.div>
    </div>
  );
}
