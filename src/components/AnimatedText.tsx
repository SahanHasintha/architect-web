import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  animation?: 'fade-in' | 'slide-up' | 'slide-left' | 'slide-right';
}

/**
 * Animated text component that triggers animation when scrolled into view
 * Supports multiple animation types
 */
const AnimatedText: React.FC<AnimatedTextProps> = ({ 
  children, 
  className = '', 
  delay = 0,
  animation = 'fade-in'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const hasAnimatedRef = useRef(false);

  // Reset animation state when route changes
  useEffect(() => {
    setIsVisible(false);
    hasAnimatedRef.current = false;
  }, [location.pathname]);

  // Add scroll listener to detect when user starts scrolling
  useEffect(() => {
    let hasScrolled = false;
    
    const handleScroll = () => {
      if (!hasScrolled) {
        hasScrolled = true;
        // User has started scrolling, animations can now trigger naturally
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      {
        threshold: 0.2, // Increased threshold for more natural triggering
        rootMargin: '0px 0px -50px 0px' // More margin to ensure element is well into view
      }
    );

    const currentRef = textRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [delay, location.pathname]);

  const getAnimationClasses = () => {
    const baseClasses = 'transform transition-all duration-700';
    
    if (!isVisible) {
      switch (animation) {
        case 'slide-up':
          return `${baseClasses} opacity-0 translate-y-8`;
        case 'slide-left':
          return `${baseClasses} opacity-0 translate-x-8`;
        case 'slide-right':
          return `${baseClasses} opacity-0 -translate-x-8`;
        default:
          return `${baseClasses} opacity-0`;
      }
    }
    
    return `${baseClasses} opacity-100 translate-y-0 translate-x-0`;
  };

  return (
    <div
      ref={textRef}
      className={`${getAnimationClasses()} ${className}`}
    >
      {children}
    </div>
  );
};

export default AnimatedText;
