import React, { useEffect, useRef, useState } from 'react';
import CelebrationBackground from './CelebrationBackground';

interface Feedback {
  id: string;
  name: string;
  role: string;
  message: string;
}

interface CustomerFeedbackProps {
  feedbacks: Feedback[];
}

const CustomerFeedback: React.FC<CustomerFeedbackProps> = ({ feedbacks }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const getCardClasses = (index: number) => {
    const baseClasses = `group relative bg-white overflow-hidden transform transition-all duration-700 cursor-pointer`;
    const visibilityClasses = isVisible 
      ? 'opacity-100 translate-y-0 scale-100' 
      : 'opacity-0 translate-y-12 scale-95';
    
    const hoverClasses = 'shadow-lg hover:shadow-2xl hover:-translate-y-2';
    
    return `${baseClasses} ${visibilityClasses} ${hoverClasses}`;
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-50 via-pink-50 to-yellow-50 relative overflow-hidden"
    >
      {/* Celebration Background Animation */}
      <CelebrationBackground />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div 
          className={`text-center mb-16 transform transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Hear from our satisfied clients about their experience working with BA Architects. 
            Their success stories reflect our commitment to excellence and innovation.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {feedbacks.map((feedback, index) => (
            <div
              key={feedback.id}
              className={getCardClasses(index)}
              style={{
                transitionDelay: `${index * 200}ms`
              }}
              onMouseEnter={() => setHoveredCard(feedback.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-sm opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              
              <div className="relative p-8 lg:p-10 z-10">
                {/* Quote icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors duration-300">
                    <svg 
                      className="w-6 h-6 text-white transition-transform duration-300 group-hover:scale-110" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                    </svg>
                  </div>
                </div>

                {/* Feedback content */}
                <blockquote className={`text-gray-700 text-lg leading-relaxed mb-8 transition-all duration-300 ${
                  hoveredCard === feedback.id ? 'text-gray-800' : ''
                }`}>
                  <div className="relative">
                    <div className="absolute -top-2 -left-2 text-blue-200 text-6xl font-serif leading-none opacity-50">"</div>
                    <div className="relative z-10 pl-6">
                      {feedback.message}
                    </div>
                    <div className="absolute -bottom-4 -right-2 text-blue-200 text-6xl font-serif leading-none opacity-50">"</div>
                  </div>
                </blockquote>

                {/* Client info */}
                <div className="border-t border-gray-100 pt-6">
                  <h4 className={`text-xl font-bold text-gray-800 mb-2 transition-all duration-300 ${
                    hoveredCard === feedback.id ? 'text-blue-600 transform translate-x-1' : ''
                  }`}>
                    {feedback.name}
                  </h4>
                  <p className={`text-sm text-gray-600 leading-relaxed transition-all duration-300 ${
                    hoveredCard === feedback.id ? 'text-gray-700' : ''
                  }`}>
                    {feedback.role}
                  </p>
                </div>

                {/* Animated bottom border */}
                <div className={`mt-4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-sm transition-all duration-500 ${
                  isVisible ? 'w-full' : 'w-0'
                }`} style={{ transitionDelay: `${index * 200 + 300}ms` }}></div>
              </div>
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerFeedback;