import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle, Mail, Linkedin } from 'lucide-react';

export function QASlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <HelpCircle className="w-24 h-24 text-purple-600 mx-auto mb-8" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-5xl font-bold mb-6"
      >
        Questions?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-xl text-muted-foreground mb-12 max-w-2xl"
      >
        Now's the time! Ask about anything - Claude, AI workflows, credit analysis applications, or getting started.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex gap-8"
      >
        <div className="flex items-center gap-2 text-muted-foreground">
          <MessageCircle className="w-5 h-5" />
          <span>Ask now</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mail className="w-5 h-5" />
          <span>Email later</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Linkedin className="w-5 h-5" />
          <span>Connect on LinkedIn</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-16 text-lg font-medium text-purple-600"
      >
        Thank you for joining today's workshop!
      </motion.div>
    </div>
  );
}
