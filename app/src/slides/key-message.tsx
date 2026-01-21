import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export function KeyMessageSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl"
      >
        <Quote className="w-16 h-16 text-purple-300 mx-auto mb-8" />

        <h2 className="text-4xl font-bold mb-8 leading-tight">
          Watch my <span className="text-purple-600">framework</span>,
          <br />
          adapt it for <span className="text-blue-600">your expertise</span>.
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4 text-xl text-muted-foreground"
        >
          <p>I'm showing you <strong>how</strong> to build an AI assistant.</p>
          <p>You decide <strong>what</strong> it should know and do.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-3 gap-6"
        >
          <div className="p-4 rounded-lg bg-muted">
            <div className="text-3xl mb-2">1</div>
            <p className="text-sm">You are the expert</p>
          </div>
          <div className="p-4 rounded-lg bg-muted">
            <div className="text-3xl mb-2">2</div>
            <p className="text-sm">Verify everything</p>
          </div>
          <div className="p-4 rounded-lg bg-muted">
            <div className="text-3xl mb-2">3</div>
            <p className="text-sm">Start small, build trust</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
