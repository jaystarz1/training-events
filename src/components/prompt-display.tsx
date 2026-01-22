import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import type { Prompt } from '@/lib/types';
import { cn } from '@/lib/utils';

interface PromptDisplayProps {
  prompts: Prompt[];
  defaultCategory?: Prompt['category'];
  className?: string;
}

const categoryConfig = {
  research: { label: 'Research', color: 'bg-cyan-100 text-cyan-800' },
  system: { label: 'System', color: 'bg-purple-100 text-purple-800' },
  exploration: { label: 'Explore', color: 'bg-blue-100 text-blue-800' },
  risk: { label: 'Risk', color: 'bg-red-100 text-red-800' },
  comparison: { label: 'Compare', color: 'bg-yellow-100 text-yellow-800' },
  output: { label: 'Output', color: 'bg-green-100 text-green-800' },
};

function PromptCard({ prompt }: { prompt: Prompt }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="relative">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{prompt.title}</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className="h-8 w-8 shrink-0"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
        <Badge className={cn('w-fit', categoryConfig[prompt.category].color)}>
          {categoryConfig[prompt.category].label}
        </Badge>
      </CardHeader>
      <CardContent>
        <pre className="text-sm whitespace-pre-wrap bg-muted p-3 rounded-md font-mono">
          {prompt.content}
        </pre>
      </CardContent>
    </Card>
  );
}

export function PromptDisplay({ prompts, defaultCategory = 'exploration', className }: PromptDisplayProps) {
  const categories = ['research', 'system', 'exploration', 'risk', 'comparison', 'output'] as const;

  const promptsByCategory = categories.reduce(
    (acc, category) => {
      acc[category] = prompts.filter((p) => p.category === category);
      return acc;
    },
    {} as Record<typeof categories[number], Prompt[]>
  );

  return (
    <div className={cn('', className)}>
      <Tabs defaultValue={defaultCategory} key={defaultCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-auto gap-1">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category} className="text-xs">
              {categoryConfig[category].label}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-4 space-y-4">
            {promptsByCategory[category].length > 0 ? (
              promptsByCategory[category].map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">
                No {categoryConfig[category].label.toLowerCase()} prompts available
              </p>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
