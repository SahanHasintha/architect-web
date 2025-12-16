import React, { useState, useEffect, useRef } from 'react';

interface SelectableOptionsProps {
  options: string[];
  onSelect?: (option: string) => void;
  className?: string;
}

const SelectableOptions: React.FC<SelectableOptionsProps> = ({ 
  options, 
  onSelect,
  className = '' 
}) => {
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);
  const [animationProgress, setAnimationProgress] = useState<Record<string, number>>({});
  const [isAnimating, setIsAnimating] = useState<Record<string, boolean>>({});
  const animationRef = useRef<number | null>(null);
  const frameCountRef = useRef<number>(0);

  const handleOptionClick = (option: string) => {
    if (onSelect) {
      onSelect(option);
    }
  };

  const handleMouseEnter = (option: string) => {
    setHoveredOption(option);
    setIsAnimating(prev => ({ ...prev, [option]: true }));
    setAnimationProgress(prev => ({ ...prev, [option]: 0 }));
    frameCountRef.current = 0;
  };

  const handleMouseLeave = (option: string) => {
    setHoveredOption(null);
    // Don't reset animation progress immediately - let it animate back
  };

  // Animation effect
  useEffect(() => {
    const hasAnyAnimating = Object.values(isAnimating).some(animating => animating);
    
    if (hasAnyAnimating) {
      const animate = () => {
        frameCountRef.current += 1;
        
        // Only update every 5th frame (12fps instead of 60fps)
        if (frameCountRef.current % 5 === 0) {
          setAnimationProgress(prev => {
            const newProgress = { ...prev };
            let hasActiveAnimations = false;

            options.forEach(option => {
              if (isAnimating[option]) {
                if (hoveredOption === option) {
                  // Moving forward (left to right) - slow speed
                  const currentProgress = prev[option] || 0;
                  const newValue = currentProgress + 0.02;
                  if (newValue >= 1) {
                    newProgress[option] = 1; // Stop at right
                  } else {
                    newProgress[option] = newValue;
                    hasActiveAnimations = true;
                  }
                } else {
                  // Moving backward (right to left) - smooth return
                  const currentProgress = prev[option] || 0;
                  const newValue = currentProgress - 0.015;
                  if (newValue <= 0) {
                    newProgress[option] = 0; // Reset to left
                    setIsAnimating(prevAnim => ({ ...prevAnim, [option]: false }));
                  } else {
                    newProgress[option] = newValue;
                    hasActiveAnimations = true;
                  }
                }
              }
            });

            if (hasActiveAnimations) {
              animationRef.current = requestAnimationFrame(animate);
            }
            return newProgress;
          });
        } else {
          animationRef.current = requestAnimationFrame(animate);
        }
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isAnimating, hoveredOption, options]);

  return (
    <>
      <div className={`flex space-x-8 justify-center items-center ${className}`}>
        {options.map((option, index) => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            onMouseEnter={() => handleMouseEnter(option)}
            onMouseLeave={() => handleMouseLeave(option)}
            className={`
              relative text-white text-lg font-medium uppercase tracking-wider
              transition-all duration-300 ease-out
              hover:text-white
              focus:outline-none
              px-2 py-1
            `}
          >
            {option}
            
            {/* Animated Underline */}
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white overflow-hidden">
              {/* Gray line animation */}
              {(hoveredOption === option || isAnimating[option]) && (
                <div 
                  className="absolute inset-0 w-full h-full bg-gray-500"
                  style={{
                    transform: `translateX(${((animationProgress[option] || 0) - 1) * 100}%)`,
                    width: '100%'
                  }}
                />
              )}
            </div>
          </button>
        ))}
      </div>
      
    </>
  );
};

export default SelectableOptions;
