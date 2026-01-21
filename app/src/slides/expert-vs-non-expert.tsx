import { motion } from 'framer-motion';
import { User, GraduationCap, AlertTriangle, CheckCircle } from 'lucide-react';

export function ExpertVsNonExpertSlide() {
  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-8 text-center"
      >
        Domain Expert vs Non-Expert
      </motion.h2>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-lg bg-red-50 border border-red-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <User className="w-8 h-8 text-red-600" />
            <h3 className="text-xl font-semibold text-red-800">Non-Expert (Me)</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 mt-1 shrink-0" />
              <span className="text-red-800">Might accept AI output at face value</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 mt-1 shrink-0" />
              <span className="text-red-800">Can't spot industry-specific errors</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 mt-1 shrink-0" />
              <span className="text-red-800">Doesn't know what questions to ask</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 mt-1 shrink-0" />
              <span className="text-red-800">May miss critical red flags</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-lg bg-green-50 border border-green-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-8 h-8 text-green-600" />
            <h3 className="text-xl font-semibold text-green-800">Domain Expert (You)</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span className="text-green-800">Validates AI analysis against experience</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span className="text-green-800">Immediately spots wrong conclusions</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span className="text-green-800">Knows which follow-up questions matter</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 mt-1 shrink-0" />
              <span className="text-green-800">Uses AI to accelerate, not replace judgment</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-4 rounded-lg bg-purple-50 border border-purple-200 text-center"
      >
        <p className="text-purple-800 text-lg font-medium">
          The exoskeleton amplifies what you already know.
          <br />
          Your expertise is the operating system.
        </p>
      </motion.div>
    </div>
  );
}
