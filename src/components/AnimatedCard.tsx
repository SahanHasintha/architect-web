import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCardProps {
  title: string;
  description: string;
  image?: string;
  delay?: number;
  variant?: 'default' | 'featured' | 'minimal';
}

/**
 * Animated card component that triggers animation when scrolled into view
 * Uses Intersection Observer API for scroll-based animations
 */
const AnimatedCard: React.FC<AnimatedCardProps> = ({ 
  title, 
  description, 
  image,
  delay = 0,
  variant = 'default'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add delay before triggering animation
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const currentRef = cardRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [delay]);

  const getCardClasses = () => {
    const baseClasses = `group relative bg-white overflow-hidden transform transition-all duration-700 cursor-pointer`;
    const visibilityClasses = isVisible 
      ? 'opacity-100 translate-y-0 scale-100' 
      : 'opacity-0 translate-y-12 scale-95';
    
    const variantClasses = {
      default: 'shadow-lg hover:shadow-2xl hover:-translate-y-2',
      featured: 'shadow-xl hover:shadow-2xl hover:-translate-y-3 ring-2 ring-blue-100',
      minimal: 'shadow-md hover:shadow-lg hover:-translate-y-1'
    };

    return `${baseClasses} ${visibilityClasses} ${variantClasses[variant]}`;
  };

  return (
    <div
      ref={cardRef}
      className={getCardClasses()}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-sm opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:animate-pulse"></div>
      <div className="absolute top-8 right-8 w-1 h-1 bg-purple-400 rounded-sm opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:animate-pulse" style={{ animationDelay: '0.2s' }}></div>
      
      {image && (
        <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
          
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isHovered ? 'scale-110 brightness-110' : 'scale-100'
            }`}
          />
          
          {/* Animated Icon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </div>
          </div>
        </div>
      )}
      
      <div className="relative p-6 z-10">
        {/* Animated Title */}
        <h3 className={`text-xl font-bold text-gray-800 mb-3 transition-all duration-300 ${
          isHovered ? 'text-blue-600 transform translate-x-1' : ''
        }`}>
          {title}
        </h3>
        
        {/* Animated Description */}
        <p className={`text-gray-600 leading-relaxed transition-all duration-300 ${
          isHovered ? 'text-gray-700' : ''
        }`}>
          {description}
        </p>
        
        {/* Animated Bottom Border */}
        <div className={`mt-4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-sm transition-all duration-500 ${
          isVisible ? 'w-full' : 'w-0'
        }`} style={{ transitionDelay: `${delay + 300}ms` }}></div>
        
        {/* Hover Arrow */}
        <div className={`mt-4 flex items-center text-blue-600 font-medium transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-x-2' : 'opacity-0 translate-x-0'
        }`}>
          <span className="text-sm">Learn More</span>
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </div>
      </div>
      
      {/* Shimmer Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
    </div>
  );
};

export default AnimatedCard;
