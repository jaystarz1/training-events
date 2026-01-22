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
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4"
      >
        What We Built Today
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 md:mb-8"
      >
        Your AI Credit Framework is ready
      </motion.p>

      <div className="space-y-2 sm:space-y-3 md:space-y-4 mb-4 sm:mb-6 md:mb-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="flex items-center gap-2 sm:gap-3 md:gap-4 p-2 sm:p-3 md:p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
          >
            <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400 shrink-0" />
            <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-green-700 dark:text-green-300 hidden sm:block" />
            <span className="text-green-800 dark:text-green-200 font-medium text-sm sm:text-base">{item.text}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="p-4 sm:p-5 md:p-6 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800"
      >
        <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2 text-sm sm:text-base">Key Takeaways</h3>
        <ul className="space-y-1 sm:space-y-2 text-purple-700 dark:text-purple-300 text-sm sm:text-base">
          <li>• AI amplifies your expertise - it doesn't replace it</li>
          <li>• The quality of your documents determines the quality of AI output</li>
          <li>• Always verify - AI makes confident-sounding errors</li>
          <li>• Start small, build trust, expand gradually</li>
        </ul>
      </motion.div>
    </div>
  );
}
