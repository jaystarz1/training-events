import { motion } from 'framer-motion';
import { Cpu, User, ArrowRight } from 'lucide-react';

export function TitleSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex items-center justify-center gap-6 mb-6">
          <div className="p-4 rounded-full bg-blue-100">
            <User className="w-12 h-12 text-blue-600" />
          </div>
          <ArrowRight className="w-8 h-8 text-muted-foreground" />
          <div className="p-4 rounded-full bg-purple-100">
            <Cpu className="w-12 h-12 text-purple-600" />
          </div>
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-5xl font-bold mb-4"
      >
        Building Your AI
        <span className="text-purple-600"> Credit Exoskeleton</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-xl text-muted-foreground mb-8"
      >
        CIC AI Training Series | Build With Me Workshop
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-sm text-muted-foreground"
      >
        2-Hour Hands-On Session
      </motion.div>
    </div>
  );
}
