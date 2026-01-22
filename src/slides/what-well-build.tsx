import { motion } from 'framer-motion';
import { FileText, Database, MessageSquare, FileOutput } from 'lucide-react';

export function WhatWellBuildSlide() {
  const items = [
    { icon: FileText, label: 'Upload Documents', desc: 'Credit apps, financials, research' },
    { icon: Database, label: 'Configure Context', desc: 'Policy, examples' },
    { icon: MessageSquare, label: 'Train the AI', desc: 'System instructions' },
    { icon: FileOutput, label: 'Generate Output', desc: 'CAMs, analysis, letters' },
  ];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4"
      >
        What We'll Build Today
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 md:mb-12"
      >
        A Claude Project configured as your credit analysis assistant
      </motion.p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="flex flex-col items-center text-center p-3 sm:p-4 md:p-6 rounded-lg bg-muted"
          >
            <div className="p-2 sm:p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-2 sm:mb-4">
              <item.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">{item.label}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 sm:mt-8 md:mt-12 p-4 sm:p-5 md:p-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
      >
        <p className="text-blue-800 dark:text-blue-200 font-medium text-center text-sm sm:text-base">
          End result: A "living database" that understands your documents and can answer
          questions, identify risks, and generate professional outputs.
        </p>
      </motion.div>
    </div>
  );
}
