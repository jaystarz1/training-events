import { useState, useEffect, useCallback } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { CountdownTimer } from '@/components/countdown-timer';
import { SectionProgress } from '@/components/section-progress';
import { NavigationControls } from '@/components/navigation-controls';
import { SlideContainer } from '@/components/slide-container';
import { PromptDisplay } from '@/components/prompt-display';
import { slides } from '@/lib/slides';
import { prompts, getPromptById } from '@/lib/prompts';
import { Eye, EyeOff, MessageSquare, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);

  const currentSlide = slides[currentSlideIndex];
  const hasPrompts = currentSlide.prompts && currentSlide.prompts.length > 0;

  // Get the default category based on the first prompt of the current slide
  const defaultCategory = hasPrompts
    ? getPromptById(currentSlide.prompts![0])?.category
    : undefined;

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
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-3 sm:px-6 py-2 sm:py-3 border-b">
        <SectionProgress currentSection={currentSlide.section} />
        <div className="flex items-center gap-2 sm:gap-4">
          <CountdownTimer initialMinutes={120} />
          {hasPrompts && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowPrompts(!showPrompts)}
              className="h-8 w-8 lg:hidden"
              title={showPrompts ? 'Hide prompts' : 'Show prompts'}
              aria-label={showPrompts ? 'Hide prompts panel' : 'Show prompts panel'}
            >
              <MessageSquare className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowNotes(!showNotes)}
            className="h-8 w-8"
            title={showNotes ? 'Hide presenter notes' : 'Show presenter notes'}
            aria-label={showNotes ? 'Hide presenter notes' : 'Show presenter notes'}
          >
            {showNotes ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row relative min-h-0 overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          <SlideContainer
            slideNumber={currentSlide.id}
            section={currentSlide.section}
          >
            {currentSlide.content}
          </SlideContainer>

          {/* Presenter notes */}
          {showNotes && currentSlide.notes && (
            <div className="px-4 sm:px-8 py-3 sm:py-4 bg-muted border-t">
              <h4 className="text-sm font-semibold text-muted-foreground mb-1">
                Presenter Notes
              </h4>
              <p className="text-sm">{currentSlide.notes}</p>
            </div>
          )}
        </div>

        {/* Prompts sidebar - only on prompt slides, hidden on mobile */}
        {hasPrompts && (
          <aside className="hidden lg:block w-80 xl:w-96 border-l p-4 overflow-auto bg-muted/30">
            <h3 className="font-semibold mb-4">All Prompts</h3>
            <PromptDisplay prompts={prompts} defaultCategory={defaultCategory} />
          </aside>
        )}

        {/* Mobile prompts drawer - only on prompt slides */}
        {hasPrompts && showPrompts && (
          <div className="lg:hidden absolute inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-auto">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">All Prompts</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowPrompts(false)}
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <PromptDisplay prompts={prompts} defaultCategory={defaultCategory} />
            </div>
          </div>
        )}
      </main>

      {/* Footer navigation */}
      <footer className="flex items-center justify-between px-3 sm:px-6 py-2 sm:py-3 border-t gap-2">
        <div className="text-xs sm:text-sm text-muted-foreground truncate min-w-0 flex-1">
          <span className="font-medium">{currentSlide.title}</span>
          <span className="mx-1 sm:mx-2 hidden xs:inline">|</span>
          <span className="hidden xs:inline">{currentSlide.duration} min</span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-xs text-muted-foreground">
          <span>jay@barkerhrs.com</span>
          <span>linkedin.com/in/jaysontarzwell</span>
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
