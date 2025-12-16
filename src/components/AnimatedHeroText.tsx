import React, { useState, useEffect } from 'react';

interface AnimatedHeroTextProps {
  texts: string[];
  className?: string;
}

/**
 * Animated hero text component inspired by UNStudio's animation style
 * Features typewriter effect and smooth character-by-character reveals
 */
const AnimatedHeroText: React.FC<AnimatedHeroTextProps> = ({ 
  texts, 
  className = '' 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Typewriter effect
  useEffect(() => {
    const currentText = texts[currentIndex];
    let charIndex = 0;
    setDisplayText('');
    setIsTyping(true);

    const typeInterval = setInterval(() => {
      if (charIndex < currentText.length) {
        setDisplayText(currentText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typeInterval);
      }
    }, 120); // Slower typing speed for better readability

    return () => clearInterval(typeInterval);
  }, [currentIndex, texts]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  // Auto-advance to next text or restart single text
  useEffect(() => {
    if (!isTyping) {
      const timeout = setTimeout(() => {
        if (texts.length > 1) {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
        } else {
          // For single text, restart the animation after a pause
          setCurrentIndex(0);
        }
      }, texts.length > 1 ? 2000 : 3000); // Wait 2s for multiple texts, 3s for single text

      return () => clearTimeout(timeout);
    }
  }, [isTyping, texts.length]);

  return (
    <>
      <style>
        {`
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
        `}
      </style>
      <div className={`text-center ${className}`}>
        <h1 
          className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-wider px-4"
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontWeight: 900,
            letterSpacing: '0.05em',
            textShadow: '2px 2px 0px rgba(0,0,0,0.2), 4px 4px 0px rgba(0,0,0,0.1)',
            lineHeight: '0.9',
            minHeight: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            wordBreak: 'break-word'
          }}
        >
          <span className="relative">
            {displayText}
            <span 
              className="inline-block w-1 h-8 sm:w-1.5 sm:h-12 md:w-2 md:h-16 lg:w-2 lg:h-20 bg-white ml-2 sm:ml-3"
              style={{ 
                opacity: showCursor ? 1 : 0,
                transition: 'opacity 0.3s ease-in-out',
                verticalAlign: 'text-bottom',
                animation: 'blink 1s infinite'
              }}
            />
          </span>
        </h1>
      </div>
    </>
  );
};

export default AnimatedHeroText;
