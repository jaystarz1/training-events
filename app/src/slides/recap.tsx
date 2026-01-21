import { motion } from 'framer-motion';
import { CheckCircle, FolderOpen, FileText, MessageSquare, FileOutput } from 'lucide-react';

export function RecapSlide() {
  const achievements = [
    { icon: FolderOpen, text: 'Created a Claude Project' },
    { icon: FileText, text: 'Uploaded documents (apps, research, financials, examples)' },
    { icon: MessageSquare, text: 'Generated custom system instructions' },
    { icon: FileOutput, text: 'Produced professional CAM output' },
  ];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-4"
      >
        What We Built Today
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xl text-muted-foreground mb-8"
      >
        Your AI Credit Exoskeleton is ready
      </motion.p>

      <div className="space-y-4 mb-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="flex items-center gap-4 p-4 rounded-lg bg-green-50 border border-green-200"
          >
            <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
            <item.icon className="w-5 h-5 text-green-700" />
            <span className="text-green-800 font-medium">{item.text}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="p-6 rounded-lg bg-purple-50 border border-purple-200"
      >
        <h3 className="font-semibold text-purple-800 mb-2">Key Takeaways</h3>
        <ul className="space-y-2 text-purple-700">
          <li>• AI amplifies your expertise - it doesn't replace it</li>
          <li>• The quality of your documents determines the quality of AI output</li>
          <li>• Always verify - AI makes confident-sounding errors</li>
          <li>• Start small, build trust, expand gradually</li>
        </ul>
      </motion.div>
    </div>
  );
}
