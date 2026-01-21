import { motion } from 'framer-motion';
import { BookOpen, Download, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HomeworkSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8"
      >
        Homework: Build Your Own
      </motion.h2>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-4xl font-bold text-purple-600 mb-2">1</div>
          <h3 className="font-semibold mb-2">Pick a Use Case</h3>
          <p className="text-sm text-muted-foreground">
            Choose one task you do repeatedly that involves analyzing documents
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-4xl font-bold text-purple-600 mb-2">2</div>
          <h3 className="font-semibold mb-2">Gather Documents</h3>
          <p className="text-sm text-muted-foreground">
            Collect examples, policies, and reference materials
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-lg bg-muted text-center"
        >
          <div className="text-4xl font-bold text-purple-600 mb-2">3</div>
          <h3 className="font-semibold mb-2">Build & Test</h3>
          <p className="text-sm text-muted-foreground">
            Follow the 11-step process and iterate on your prompts
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-lg bg-blue-50 border border-blue-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <h3 className="font-semibold text-blue-800">Prompt Patterns Handout</h3>
        </div>
        <p className="text-blue-700 mb-4">
          All the prompts from today's session are in your handout. Use them as templates
          for your own projects.
        </p>
        <div className="flex gap-4">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download Handout
          </Button>
          <Button variant="outline" className="gap-2">
            <Mail className="w-4 h-4" />
            Email Me Questions
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
