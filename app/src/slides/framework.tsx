import { motion } from 'framer-motion';
import { User, Plus, Cpu, Equal, Zap } from 'lucide-react';

export function FrameworkSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-12 text-center"
      >
        The Exoskeleton Framework
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center justify-center gap-4 mb-12"
      >
        <div className="flex flex-col items-center p-6 rounded-lg bg-blue-100">
          <User className="w-12 h-12 text-blue-600 mb-2" />
          <span className="font-semibold">Your Expertise</span>
        </div>

        <Plus className="w-8 h-8 text-muted-foreground" />

        <div className="flex flex-col items-center p-6 rounded-lg bg-purple-100">
          <Cpu className="w-12 h-12 text-purple-600 mb-2" />
          <span className="font-semibold">AI Workflow</span>
        </div>

        <Equal className="w-8 h-8 text-muted-foreground" />

        <div className="flex flex-col items-center p-6 rounded-lg bg-green-100">
          <Zap className="w-12 h-12 text-green-600 mb-2" />
          <span className="font-semibold">Exoskeleton</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-3xl mx-auto"
      >
        <h3 className="text-2xl font-semibold mb-4 text-center">
          What is an "Exoskeleton"?
        </h3>
        <ul className="space-y-3 text-lg">
          <li className="flex items-start gap-3">
            <span className="text-green-600 font-bold">+</span>
            <span>An external support structure that <strong>amplifies</strong> human capability</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 font-bold">+</span>
            <span>Handles heavy lifting while <strong>you provide direction</strong></span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-green-600 font-bold">+</span>
            <span>Extends your reach <strong>without removing your expertise</strong></span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
