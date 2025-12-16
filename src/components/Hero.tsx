import React from 'react';
import AnimatedHeroText from './AnimatedHeroText';

interface HeroProps {
  animatedTexts?: string[];
  backgroundImage?: string;
  backgroundVideo?: string;
}

/**
 * Hero section component with full-width background image or video
 * Displays title and subtitle overlaid on the background
 */
const Hero: React.FC<HeroProps> = ({ 
  animatedTexts = ['WE BUILD DREAMS'],
  backgroundImage = 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  backgroundVideo
}) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video or Image */}
      {backgroundVideo ? (
        <>
          {/* Background Video */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={backgroundVideo} type="video/mp4" />
            {/* Fallback to background image if video fails */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${backgroundImage})` }}
            />
          </video>
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </>
      ) : (
        <>
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </>
      )}

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
        <AnimatedHeroText 
          texts={animatedTexts}
          className="mb-8"
        />
      </div>
    </section>
  );
};

export default Hero;
