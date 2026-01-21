import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export function BuildProcessSlide() {
  const steps = [
    'Create the Project',
    'Add the Intake Application',
    'Add Research Document',
    'Add Financials (Clean)',
    'Add Golden Examples',
    'Generate System Instruction',
    'Test: Explain the Business',
    'Test: What Risks Do You See?',
    'Add Wonky Financials',
    'Test: What Changed?',
    'Generate CAM Output',
  ];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8"
      >
        The 11-Step Build Process
      </motion.h2>

      <div className="grid grid-cols-2 gap-x-12 gap-y-3">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            className="flex items-center gap-3"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-600 font-bold text-sm shrink-0">
              {index + 1}
            </div>
            <span className="text-lg">{step}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 flex items-center gap-3 p-4 rounded-lg bg-green-50 border border-green-200"
      >
        <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
        <p className="text-green-800">
          By the end, you'll have a working credit analysis assistant you can adapt for your own projects.
        </p>
      </motion.div>
    </div>
  );
}
