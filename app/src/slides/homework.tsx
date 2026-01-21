import { motion } from 'framer-motion';
import { BookOpen, Download, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HomeworkSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8"
      >
        Homework: Build Your Own
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 mb-1 sm:mb-2">1</div>
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Pick a Use Case</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Choose one task you do repeatedly that involves analyzing documents
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 mb-1 sm:mb-2">2</div>
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Gather Documents</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Collect examples, policies, and reference materials
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-4 sm:p-5 md:p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 mb-1 sm:mb-2">3</div>
          <h3 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Build & Test</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Follow the 11-step process and iterate on your prompts
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="p-4 sm:p-5 md:p-6 rounded-lg bg-blue-50 border border-blue-200"
      >
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
          <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
          <h3 className="font-semibold text-blue-800 text-sm sm:text-base">Prompt Patterns Handout</h3>
        </div>
        <p className="text-blue-700 mb-3 sm:mb-4 text-sm sm:text-base">
          All the prompts from today's session are in your handout. Use them as templates
          for your own projects.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
          <Button variant="outline" className="gap-2 text-sm">
            <Download className="w-4 h-4" />
            Download Handout
          </Button>
          <Button variant="outline" className="gap-2 text-sm">
            <Mail className="w-4 h-4" />
            Email Me Questions
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
