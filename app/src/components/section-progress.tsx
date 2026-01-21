import { SECTION_CONFIG, type Section } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SectionProgressProps {
  currentSection: Section;
  className?: string;
}

const sectionOrder: Section[] = ['intro', 'framework', 'build', 'wrapup'];

export function SectionProgress({ currentSection, className }: SectionProgressProps) {
  const currentIndex = sectionOrder.indexOf(currentSection);

  return (
    <div className={cn('flex gap-1', className)}>
      {sectionOrder.map((section, index) => {
        const config = SECTION_CONFIG[section];
        const isActive = index === currentIndex;
        const isPast = index < currentIndex;

        return (
          <div
            key={section}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all',
              isActive && `${config.color} text-white`,
              isPast && 'bg-muted text-muted-foreground',
              !isActive && !isPast && 'bg-muted/50 text-muted-foreground/50'
            )}
          >
            <span>{config.label}</span>
            <span className="text-xs opacity-75">{config.totalMinutes}m</span>
          </div>
        );
      })}
    </div>
  );
}
