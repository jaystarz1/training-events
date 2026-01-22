import { motion } from 'framer-motion';
import { FileSpreadsheet, FileText, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function ResourcesSlide() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (url: string, index: number) => {
    navigator.clipboard.writeText(url);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const resources = [
    { name: 'Credit Application', type: 'doc', url: 'https://docs.google.com/document/d/11B46cAJyYGke6CLiOP9J29peTE1-h5Pas-YOMqxqtU0/edit' },
    { name: 'Deep Research Document', type: 'doc', url: 'https://docs.google.com/document/d/1xfpINf-MNoC5jOpcjKZTqfDA5GQ1NSzt3TY04PNaSeE/edit' },
    { name: 'Nordic Financials (Clean)', type: 'spreadsheet', url: 'https://docs.google.com/spreadsheets/d/1_--ElRmeznb06LdsmQiLDu1gEntj_mx3gA-uesG7w8g/edit' },
    { name: 'Nordic Financials (Questionable)', type: 'spreadsheet', url: 'https://docs.google.com/spreadsheets/d/1RM9PY0VpXFiBU4TBXSgWd4kF-nTjbKj738GzzJuNZ30/edit' },
    { name: 'CAM Example - Approval', type: 'doc', url: 'https://docs.google.com/document/d/1VL8jEN6HqDpvQpYp9ZuGE7C22kyecbSNPSKlL9V0KOI/edit' },
    { name: 'CAM Example - Decline', type: 'doc', url: 'https://docs.google.com/document/d/1-iScHUrbs5pzjZqPUBGibAU6xWOybl6DzZVwYJlm-XU/edit' },
    { name: 'Internal Credit Policy', type: 'doc', url: 'https://docs.google.com/document/d/1nwiCCcVxRj-84PnTEBglVTLyFqaI5iBajZ-DJ5ggncs/edit' },
    { name: 'Prompt Patterns Handout', type: 'doc', url: 'https://docs.google.com/document/d/1U7kpcbEOQggKQcmbp5BUbkzweE6TfNofnXen7xXB9hQ/edit' },
  ];

  return (
    <div className="flex flex-col justify-center h-full">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4"
      >
        Download Resources
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6 md:mb-8"
      >
        All materials available in Google Drive
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
        {resources.map((resource, index) => (
          <motion.div
            key={resource.url}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 md:p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
          >
            {resource.type === 'spreadsheet' ? (
              <FileSpreadsheet className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 shrink-0" />
            ) : (
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />
            )}
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-xs sm:text-sm font-medium truncate hover:underline"
            >
              {resource.name}
            </a>
            <button
              onClick={() => copyToClipboard(resource.url, index)}
              className="p-1 hover:bg-background rounded transition-colors"
              title="Copy link for Zoom chat"
            >
              {copiedIndex === index ? (
                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 shrink-0" />
              ) : (
                <Copy className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground shrink-0" />
              )}
            </button>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:bg-background rounded transition-colors"
              title="Open in new tab"
            >
              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground shrink-0" />
            </a>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 sm:mt-6 md:mt-8 flex justify-center"
      >
        <p className="text-xs sm:text-sm text-muted-foreground">
          Click the <Copy className="w-3 h-3 inline mx-1" /> icon to copy links for Zoom chat
        </p>
      </motion.div>
    </div>
  );
}
