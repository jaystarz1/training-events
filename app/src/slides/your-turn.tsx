import { motion } from 'framer-motion';
import { Rocket, Clock, HelpCircle } from 'lucide-react';

export function YourTurnSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Rocket className="w-20 h-20 text-purple-600 mx-auto mb-8" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-5xl font-bold mb-6"
      >
        Your Turn!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-xl text-muted-foreground mb-12 max-w-2xl"
      >
        Now replicate what we just built. Use the same documents or bring your own.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 gap-8 max-w-2xl"
      >
        <div className="p-6 rounded-lg bg-muted flex flex-col items-center">
          <Clock className="w-10 h-10 text-blue-600 mb-4" />
          <h3 className="font-semibold mb-2">Take Your Time</h3>
          <p className="text-sm text-muted-foreground">
            Work through the steps at your own pace
          </p>
        </div>
        <div className="p-6 rounded-lg bg-muted flex flex-col items-center">
          <HelpCircle className="w-10 h-10 text-green-600 mb-4" />
          <h3 className="font-semibold mb-2">Ask Questions</h3>
          <p className="text-sm text-muted-foreground">
            Raise your hand - I'll come help
          </p>
        </div>
      </motion.div>
    </div>
  );
}
