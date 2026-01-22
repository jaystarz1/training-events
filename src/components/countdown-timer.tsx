import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CountdownTimerProps {
  initialMinutes: number;
  onComplete?: () => void;
  className?: string;
}

export function CountdownTimer({ initialMinutes, onComplete, className }: CountdownTimerProps) {
  const [totalSeconds, setTotalSeconds] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const isLowTime = totalSeconds < 300; // under 5 minutes

  const formatTime = useCallback((min: number, sec: number) => {
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isRunning && totalSeconds > 0) {
      interval = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, totalSeconds, onComplete]);

  const handleReset = () => {
    setTotalSeconds(initialMinutes * 60);
    setIsRunning(false);
    setIsComplete(false);
  };

  const toggleRunning = () => {
    if (isComplete) {
      handleReset();
    } else {
      setIsRunning(!isRunning);
    }
  };

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        className={cn(
          'font-mono text-2xl font-bold tabular-nums transition-colors',
          isLowTime && 'text-red-500 animate-pulse',
          isComplete && 'text-red-600'
        )}
      >
        {formatTime(minutes, seconds)}
      </div>
      <div className="flex gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleRunning}
          className="h-8 w-8"
        >
          {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleReset}
          className="h-8 w-8"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
