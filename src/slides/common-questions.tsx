import { motion } from 'framer-motion';

export function CommonQuestionsSlide() {
  const faqs = [
    {
      q: 'How much does Claude Pro cost?',
      a: '$20/month for unlimited projects and priority access.',
    },
    {
      q: 'Can I share a project with my team?',
      a: 'Yes - Claude Team plans allow shared projects with role-based access.',
    },
    {
      q: 'What file types can I upload?',
      a: 'PDFs, spreadsheets (xlsx, csv), Word docs, text files, and images.',
    },
    {
      q: 'Is my data secure?',
      a: 'Claude Pro data is not used for training. Enterprise plans offer additional compliance.',
    },
    {
      q: 'Can it connect to our internal systems?',
      a: 'The $20/month plan can connect to local files via the Claude desktop app. API integration is possible for developers.',
    },
    {
      q: 'What about confidential client data?',
      a: 'Review your firm\'s AI policy. Consider de-identifying documents first.',
    },
  ];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8"
      >
        FAQs
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="p-3 sm:p-4 rounded-lg bg-muted"
          >
            <h3 className="font-semibold mb-1 sm:mb-2 text-purple-600 dark:text-purple-400 text-sm sm:text-base">{faq.q}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">{faq.a}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
