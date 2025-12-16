import React, { useState, useEffect, useRef } from 'react';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
}

interface ScrollGalleryProps {
  images: GalleryImage[];
  autoScrollSpeed?: number;
  className?: string;
}

/**
 * Horizontal carousel gallery component with automatic sliding transitions
 * Slides images horizontally every 3-5 seconds with smooth animations
 */
const ScrollGallery: React.FC<ScrollGalleryProps> = ({ 
  images, 
  autoScrollSpeed = 2000,
  className = '' 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const galleryRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-carousel functionality
  useEffect(() => {
    if (!isPlaying || images.length <= 1) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, autoScrollSpeed);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, autoScrollSpeed, images.length]);

  // Manual navigation functions
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsPlaying(false);
    // Restart auto-play after 5 seconds of inactivity
    setTimeout(() => setIsPlaying(true), 5000);
  };

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  };

  const goToNext = () => {
    const newIndex = (currentIndex + 1) % images.length;
    goToSlide(newIndex);
  };

  // Pause/resume functions
  const pauseCarousel = () => {
    setIsPlaying(false);
  };

  const resumeCarousel = () => {
    setIsPlaying(true);
  };

  if (!images.length) return null;

  return (
    <div 
      ref={galleryRef}
      className={`relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden shadow-2xl ${className}`}
      onMouseEnter={pauseCarousel}
      onMouseLeave={resumeCarousel}
    >
      {/* Images Container - Horizontal Sliding */}
      <div 
        className="flex w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div
            key={image.id}
            className="relative w-full h-full flex-shrink-0"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
              <h3 className={`text-xl md:text-2xl lg:text-3xl font-bold mb-2 transition-all duration-700 ${
                index === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}>
                {image.title}
              </h3>
              <p className={`text-sm md:text-base lg:text-lg opacity-90 transition-all duration-700 delay-200 ${
                index === currentIndex ? 'translate-y-0 opacity-90' : 'translate-y-4 opacity-0'
              }`}>
                {image.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Play/Pause Indicator */}
      <div className="absolute top-4 left-4">
        <div className={`w-3 h-3 rounded-sm transition-colors duration-300 ${
          isPlaying ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'
        }`}></div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 md:p-3 rounded-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Previous image"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 md:p-3 rounded-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Next image"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-sm transition-all duration-300 focus:outline-none ${
              index === currentIndex
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-gradient-to-r from-gray-400 to-gray-600 transition-all duration-700"
          style={{ width: `${((currentIndex + 1) / images.length) * 100}%` }}
        />
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-md px-3 py-1 text-white text-sm font-medium">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

export default ScrollGallery;
