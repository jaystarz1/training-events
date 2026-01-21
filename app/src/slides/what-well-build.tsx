import { motion } from 'framer-motion';
import { FileText, Database, MessageSquare, FileOutput } from 'lucide-react';

export function WhatWellBuildSlide() {
  const items = [
    { icon: FileText, label: 'Upload Documents', desc: 'Credit apps, financials, research' },
    { icon: Database, label: 'Configure Context', desc: 'Policy, golden examples' },
    { icon: MessageSquare, label: 'Train the AI', desc: 'System instructions' },
    { icon: FileOutput, label: 'Generate Output', desc: 'CAMs, analysis, letters' },
  ];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-4"
      >
        What We'll Build Today
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xl text-muted-foreground mb-12"
      >
        A Claude Project configured as your credit analysis assistant
      </motion.p>

      <div className="grid grid-cols-4 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="flex flex-col items-center text-center p-6 rounded-lg bg-muted"
          >
            <div className="p-3 rounded-full bg-purple-100 mb-4">
              <item.icon className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">{item.label}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 p-6 rounded-lg bg-blue-50 border border-blue-200"
      >
        <p className="text-blue-800 font-medium text-center">
          End result: A "living database" that understands your documents and can answer
          questions, identify risks, and generate professional outputs.
        </p>
      </motion.div>
    </div>
  );
}
