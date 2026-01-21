import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle, Mail, Linkedin } from 'lucide-react';

export function QASlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <HelpCircle className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-purple-600 mx-auto mb-4 sm:mb-6 md:mb-8" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 md:mb-6"
      >
        Questions?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 md:mb-12 max-w-2xl px-4"
      >
        Now's the time! Ask about anything - Claude, AI workflows, credit analysis applications, or getting started.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8"
      >
        <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base">
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Ask now</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base">
          <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Email later</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base">
          <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Connect on LinkedIn</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8 sm:mt-12 md:mt-16 text-base sm:text-lg font-medium text-purple-600"
      >
        Thank you for joining today's workshop!
      </motion.div>
    </div>
  );
}
