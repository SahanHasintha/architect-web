import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

interface SlideData {
  id: string;
  image: string;
  title: string;
  description: string;
  details: string;
}

interface ScrollSlidesProps {
  slides: SlideData[];
  className?: string;
}

/**
 * UNStudio-style scroll-triggered slides component
 * Clean, smooth page-turning effect with perfect top alignment
 */
const ScrollSlides: React.FC<ScrollSlidesProps> = ({ slides, className = '' }) => {
  // const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionProgress, setTransitionProgress] = useState(0);
  const [nextSlide, setNextSlide] = useState<number | null>(null);
  const [transitionDirection, setTransitionDirection] = useState<'forward' | 'backward'>('forward');
  const sectionRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollAccumulator = useRef(0);
  const scrollThreshold = 40; // More responsive for smoother navigation
  const isScrollJackedRef = useRef(false);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!sectionRef.current || isTransitioning) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      
      // More lenient scroll-jack zone detection for easier exit
      const isInScrollZone = sectionTop <= 100 && sectionBottom >= viewportHeight - 100;
      
      if (isInScrollZone) {
        // Check if we should exit before preventing default
        const direction = e.deltaY > 0 ? 1 : -1;
        let shouldExit = false;
        
        if (direction > 0 && currentSlide >= slides.length - 1) {
          // At last slide scrolling down - allow exit
          shouldExit = true;
        } else if (direction < 0 && currentSlide <= 0) {
          // At first slide scrolling up - allow exit
          shouldExit = true;
        }
        
        if (shouldExit) {
          // Don't prevent default - allow natural scrolling
          isScrollJackedRef.current = false;
          scrollAccumulator.current = 0;
          return;
        }
        
        // Prevent default only if we're staying in the gallery
        e.preventDefault();
        isScrollJackedRef.current = true;
        
        // Accumulate scroll delta
        scrollAccumulator.current += e.deltaY;
        const absAccumulator = Math.abs(scrollAccumulator.current);
        
        if (absAccumulator >= scrollThreshold) {
          let targetSlide = currentSlide;
          
          if (direction > 0) {
            // Scrolling down - next slide
            if (currentSlide < slides.length - 1) {
              targetSlide = currentSlide + 1;
            }
          } else {
            // Scrolling up - previous slide
            if (currentSlide > 0) {
              targetSlide = currentSlide - 1;
            }
          }
          
          if (targetSlide !== currentSlide) {
            // Set transition direction
            setTransitionDirection(direction > 0 ? 'forward' : 'backward');
            setIsTransitioning(true);
            setNextSlide(targetSlide);
            setTransitionProgress(0);
            scrollAccumulator.current = 0;
            
            // Smooth book-like transition with fade effect
            const transitionDuration = 800;
            const startTime = Date.now();
            
            const animateTransition = () => {
              const elapsed = Date.now() - startTime;
              const rawProgress = Math.min(elapsed / transitionDuration, 1);
              
              // Apply smooth easing curve (ease-in-out cubic)
              const progress = rawProgress < 0.5 
                ? 4 * rawProgress * rawProgress * rawProgress 
                : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;
              
              setTransitionProgress(progress);
              
              if (rawProgress < 1) {
                requestAnimationFrame(animateTransition);
              } else {
                // Transition complete
                setCurrentSlide(targetSlide);
                setNextSlide(null);
                setTransitionProgress(0);
                setIsTransitioning(false);
              }
            };
            
            requestAnimationFrame(animateTransition);
          }
        }
      } else {
        // Reset when outside scroll zone
        isScrollJackedRef.current = false;
        scrollAccumulator.current = 0;
      }
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isScrollJackedRef.current || isTransitioning) return;
      
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const targetSlide = currentSlide < slides.length - 1 ? currentSlide + 1 : 0;
        if (targetSlide !== currentSlide) {
          setTransitionDirection('forward');
          setIsTransitioning(true);
          setNextSlide(targetSlide);
          setTransitionProgress(0);
          
          // Use same smooth transition as scroll
          const transitionDuration = 800;
          const startTime = Date.now();
          
          const animateTransition = () => {
            const elapsed = Date.now() - startTime;
            const rawProgress = Math.min(elapsed / transitionDuration, 1);
            
            // Apply smooth easing curve (ease-in-out cubic)
            const progress = rawProgress < 0.5 
              ? 4 * rawProgress * rawProgress * rawProgress 
              : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;
            
            setTransitionProgress(progress);
            
            if (rawProgress < 1) {
              requestAnimationFrame(animateTransition);
            } else {
              setCurrentSlide(targetSlide);
              setNextSlide(null);
              setTransitionProgress(0);
              setIsTransitioning(false);
            }
          };
          
          requestAnimationFrame(animateTransition);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const targetSlide = currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
        if (targetSlide !== currentSlide) {
          setTransitionDirection('backward');
          setIsTransitioning(true);
          setNextSlide(targetSlide);
          setTransitionProgress(0);
          
          // Use same smooth transition as scroll
          const transitionDuration = 800;
          const startTime = Date.now();
          
          const animateTransition = () => {
            const elapsed = Date.now() - startTime;
            const rawProgress = Math.min(elapsed / transitionDuration, 1);
            
            // Apply smooth easing curve (ease-in-out cubic)
            const progress = rawProgress < 0.5 
              ? 4 * rawProgress * rawProgress * rawProgress 
              : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;
            
            setTransitionProgress(progress);
            
            if (rawProgress < 1) {
              requestAnimationFrame(animateTransition);
            } else {
              setCurrentSlide(targetSlide);
              setNextSlide(null);
              setTransitionProgress(0);
              setIsTransitioning(false);
            }
          };
          
          requestAnimationFrame(animateTransition);
        }
      }
    };

    // Handle scroll events to detect when to exit gallery
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      
      // Check if we should be in scroll-jack mode (more lenient)
      const shouldBeScrollJacked = sectionTop <= 100 && sectionBottom >= viewportHeight - 100;
      
      if (!shouldBeScrollJacked && isScrollJackedRef.current) {
        // We've scrolled out of the gallery section
        isScrollJackedRef.current = false;
        scrollAccumulator.current = 0;
        setIsTransitioning(false);
        setNextSlide(null);
        setTransitionProgress(0);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlide, slides.length, isTransitioning]);

  if (!slides.length) return null;

  return (
    <div
      ref={sectionRef}
      className={`relative bg-gray-400 ${className}`}
      style={{ height: `${slides.length * 50}vh` }} // Much reduced height for easier navigation
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center py-2 sm:py-6 lg:py-16 px-2 sm:px-4 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          {/* Section Header */}
          <div className="mb-2 sm:mb-6 lg:mb-16 transition-all duration-700 opacity-100 translate-y-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Our Featured Projects
            </h2>
          </div>

          {/* Slides Container - Layered 3D Transitions */}
          <div 
            className="relative h-[calc(100vh-2rem)] sm:h-[calc(100vh-3rem)] lg:h-[calc(100vh-8rem)] overflow-hidden"
            style={{ perspective: '1000px' }}
          >
            {slides.map((slide, index) => {
              const isCurrent = index === currentSlide;
              const isNext = index === nextSlide;
              
              // Calculate opacity and transform for slide-up transition
              let opacity = 0;
              let scale = 1;
              let translateY = 0;
              let translateZ = 0;
              let blur = 0;
              
              if (isCurrent && !isTransitioning) {
                opacity = 1;
                scale = 1;
                translateY = 0;
                translateZ = 0;
                blur = 0;
              } else if (isCurrent && isTransitioning) {
                // Current slide shrinks and moves away with smooth easing
                const easeOut = 1 - Math.pow(1 - transitionProgress, 3); // Cubic ease-out
                opacity = 1 - (easeOut * 0.4); // Fade more gradually
                scale = 1 - (easeOut * 0.08); // Shrink to 92% size (less dramatic)
                
                if (transitionDirection === 'forward') {
                  // Moving forward: current slide moves up and back
                  translateY = -easeOut * 40; // Move upward to make room for new slide
                  translateZ = -easeOut * 15; // Move back slightly
                  blur = easeOut * 2; // Subtle blur effect
                } else {
                  // Moving backward: current slide moves down and back
                  translateY = easeOut * 40; // Move downward to make room for new slide
                  translateZ = -easeOut * 15; // Move back slightly
                  blur = easeOut * 2; // Subtle blur effect
                }
              } else if (isNext && isTransitioning) {
                // Next slide slides in with smooth easing
                const easeIn = Math.pow(transitionProgress, 2); // Quadratic ease-in
                const easeOut = 1 - Math.pow(1 - transitionProgress, 2); // Quadratic ease-out
                
                opacity = easeIn; // Fade in with ease-in
                scale = 0.92 + (easeOut * 0.08); // Start at 92% and grow to 100%
                
                if (transitionDirection === 'forward') {
                  // Moving forward: next slide comes from bottom (position 2)
                  translateY = 60 - (easeOut * 60); // Start from lower position and slide up
                  translateZ = 15 - (easeOut * 15); // Start behind and come forward
                  blur = (1 - easeOut) * 3; // Start blurred and clear up
                } else {
                  // Moving backward: next slide comes from top (position 3 - navigation level)
                  translateY = -120 + (easeOut * 120); // Start from higher position (navigation level)
                  translateZ = 15 - (easeOut * 15); // Start behind and come forward
                  blur = (1 - easeOut) * 3; // Start blurred and clear up
                }
              }
              
              return (
                <div
                  key={slide.id}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  className={`absolute inset-0 transition-all duration-800 ease-out`}
                  style={{
                    opacity: opacity,
                    transform: `scale(${scale}) translateY(${translateY}vh) translateZ(${translateZ}px)`,
                    transformStyle: 'preserve-3d',
                    filter: `blur(${blur}px)`,
                    zIndex: isNext ? 1000 : (isCurrent ? 999 : 100)
                  }}
                >
                {/* Clean White Card */}
                <div className={`w-full h-full bg-white shadow-lg rounded-xl relative transition-all duration-500 flex items-center justify-center`}>
                  <div className="w-full max-w-sm sm:max-w-md lg:max-w-none h-full flex flex-col lg:grid lg:grid-cols-2 lg:gap-0">
                    {/* Image Container - Centered on mobile, Left on desktop */}
                    <div className="flex-1 lg:flex-none flex items-center justify-center p-4 lg:p-6">
                      <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-none h-64 sm:h-72 lg:h-full overflow-hidden rounded-lg bg-gray-50">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>

                    {/* Content - Centered on mobile, Right on desktop */}
                    <div className="flex-1 lg:flex-none flex flex-col justify-center items-center text-center lg:text-left p-4 lg:p-8">
                      <div className={`transition-all duration-500 max-w-sm lg:max-w-none ${
                        isCurrent ? 'opacity-100 translate-y-0' : 'opacity-80 translate-y-2'
                      }`}>
                        {/* Project Title */}
                        <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-3 sm:mb-4 lg:mb-6">
                          Project {String(index + 1).padStart(2, '0')}
                        </h3>
                        
                        {/* Subtitle */}
                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-gray-700 leading-relaxed">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ScrollSlides;