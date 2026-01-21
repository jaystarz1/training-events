import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, RefreshCw, FileQuestion } from 'lucide-react';

export function TroubleshootingSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8"
      >
        When AI Hallucinates
      </motion.h2>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            Signs of Hallucination
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">!</span>
              <span>Confident statements about numbers not in your docs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">!</span>
              <span>Industry "facts" that feel generic or off</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">!</span>
              <span>Names or dates that don't match your files</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">!</span>
              <span>Recommendations without citing your documents</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            How to Fix It
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <RefreshCw className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span><strong>Regenerate:</strong> Click regenerate for a fresh response</span>
            </li>
            <li className="flex items-start gap-2">
              <FileQuestion className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span><strong>Cite sources:</strong> Ask "Show me where in the documents you found this"</span>
            </li>
            <li className="flex items-start gap-2">
              <RefreshCw className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span><strong>Be specific:</strong> Re-ask with more constraints</span>
            </li>
            <li className="flex items-start gap-2">
              <FileQuestion className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span><strong>Challenge:</strong> "Are you sure? Double-check the financials."</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-4 rounded-lg bg-blue-50 border border-blue-200"
      >
        <p className="text-blue-800">
          <strong>Remember:</strong> AI makes confident-sounding errors.
          Your expertise is the verification layer.
        </p>
      </motion.div>
    </div>
  );
}
