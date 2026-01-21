import { useState, useEffect, useCallback } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { CountdownTimer } from '@/components/countdown-timer';
import { SectionProgress } from '@/components/section-progress';
import { NavigationControls } from '@/components/navigation-controls';
import { SlideContainer } from '@/components/slide-container';
import { PromptDisplay } from '@/components/prompt-display';
import { slides } from '@/lib/slides';
import { prompts, getPromptById } from '@/lib/prompts';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);

  const currentSlide = slides[currentSlideIndex];
  const slidePrompts = currentSlide.prompts
    ?.map((id) => getPromptById(id))
    .filter(Boolean) ?? [];

  const goToNextSlide = useCallback(() => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  }, [currentSlideIndex]);

  const goToPreviousSlide = useCallback(() => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  }, [currentSlideIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPreviousSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextSlide, goToPreviousSlide]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b">
        <SectionProgress currentSection={currentSlide.section} />
        <div className="flex items-center gap-4">
          <CountdownTimer initialMinutes={120} />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowNotes(!showNotes)}
            className="h-8 w-8"
            title={showNotes ? 'Hide presenter notes' : 'Show presenter notes'}
          >
            {showNotes ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex">
        <div className="flex-1 flex flex-col">
          <SlideContainer
            slideNumber={currentSlide.id}
            section={currentSlide.section}
          >
            {currentSlide.content}
          </SlideContainer>

          {/* Presenter notes */}
          {showNotes && currentSlide.notes && (
            <div className="px-8 py-4 bg-muted border-t">
              <h4 className="text-sm font-semibold text-muted-foreground mb-1">
                Presenter Notes
              </h4>
              <p className="text-sm">{currentSlide.notes}</p>
            </div>
          )}
        </div>

        {/* Prompts sidebar */}
        {slidePrompts.length > 0 && (
          <aside className="w-96 border-l p-4 overflow-auto bg-muted/30">
            <h3 className="font-semibold mb-4">Prompts for this slide</h3>
            <PromptDisplay prompts={slidePrompts as typeof prompts} />
          </aside>
        )}
      </main>

      {/* Footer navigation */}
      <footer className="flex items-center justify-between px-6 py-3 border-t">
        <div className="text-sm text-muted-foreground">
          <span className="font-medium">{currentSlide.title}</span>
          <span className="mx-2">|</span>
          <span>{currentSlide.duration} min</span>
        </div>
        <NavigationControls
          currentSlide={currentSlideIndex}
          totalSlides={slides.length}
          onPrevious={goToPreviousSlide}
          onNext={goToNextSlide}
        />
      </footer>

      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;
