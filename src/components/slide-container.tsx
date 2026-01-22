import { motion, AnimatePresence } from 'framer-motion';
import type { Section } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SlideContainerProps {
  children: React.ReactNode;
  slideNumber: number;
  section: Section;
  className?: string;
}

export function SlideContainer({
  children,
  slideNumber,
  section,
  className,
}: SlideContainerProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slideNumber}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          'slide-content flex-1 flex flex-col p-4 sm:p-6 md:p-8 lg:p-12 overflow-auto min-h-0',
          className
        )}
        data-section={section}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
