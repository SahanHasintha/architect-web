import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface RightSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Right-side sidebar component for web view
 * Slides in from the right when opened
 * Black background with white text for readability
 */
const RightSidebar: React.FC<RightSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  const handleNavClick = () => {
    onClose(); // Close sidebar when navigating
    // Scroll to top when navigating to a new page with a small delay
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleMouseEnter = (itemId: string) => {
    setHoveredItem(itemId);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const getTextColor = (itemId: string, isActive: boolean = false) => {
    if (isActive) return 'text-white';
    if (hoveredItem === null) return 'text-white';
    if (hoveredItem === itemId) return 'text-white';
    return 'text-[#A0A0A0]'; // Exact color #A0A0A0 as specified
  };

  // Handle ESC key press
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
      // Prevent body scroll when sidebar is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      // Reset hover state when sidebar closes
      setHoveredItem(null);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Right Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-black border-l border-gray-800 shadow-lg transform transition-transform duration-300 ease-out z-50 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <div className="flex items-center">
              <img 
                src="/BAAcrhitectsLogo.png" 
                alt="BA Architects Logo" 
                className="w-32 h-32 object-contain py-1"
              />
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-200 hover:text-white hover:bg-gray-800 rounded-lg focus:outline-none transition-colors duration-200"
              aria-label="Close sidebar"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-6 py-6" onMouseLeave={handleMouseLeave}>
            <div className="space-y-2">
              <Link
                to="/"
                onClick={handleNavClick}
                onMouseEnter={() => handleMouseEnter('home')}
                className={`flex items-center px-4 py-3 rounded-lg text-xl font-medium transition-colors duration-200 ${
                  getTextColor('home', isActive('/'))
                }`}
              >
                <svg className={`w-5 h-5 mr-3 transition-colors duration-200 ${getTextColor('home', isActive('/'))}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
                Home
              </Link>
              <Link
                to="/about"
                onClick={handleNavClick}
                onMouseEnter={() => handleMouseEnter('about')}
                className={`flex items-center px-4 py-3 rounded-lg text-xl font-medium transition-colors duration-200 ${
                  getTextColor('about', isActive('/about'))
                }`}
              >
                <svg className={`w-5 h-5 mr-3 transition-colors duration-200 ${getTextColor('about', isActive('/about'))}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                About Us
              </Link>
              <Link
                to="/quote"
                onClick={handleNavClick}
                onMouseEnter={() => handleMouseEnter('quote')}
                className={`flex items-center px-4 py-3 rounded-lg text-xl font-medium transition-colors duration-200 ${
                  getTextColor('quote', isActive('/quote'))
                }`}
              >
                <svg className={`w-5 h-5 mr-3 transition-colors duration-200 ${getTextColor('quote', isActive('/quote'))}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Get Quote
              </Link>
            </div>
            
            {/* Services Section */}
            <div className="mt-8">
              <h3 className={`text-lg font-semibold mb-4 px-4 transition-colors duration-200 ${getTextColor('services')}`}>Our Services</h3>
              <div className="space-y-2">
                <div 
                  className={`px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer ${getTextColor('residential')}`}
                  onMouseEnter={() => handleMouseEnter('residential')}
                >
                  <div className="flex items-center">
                    <svg className={`w-4 h-4 mr-3 transition-colors duration-200 ${getTextColor('residential')}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
                    </svg>
                    Residential Construction
                  </div>
                </div>
                <div 
                  className={`px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer ${getTextColor('educational')}`}
                  onMouseEnter={() => handleMouseEnter('educational')}
                >
                  <div className="flex items-center">
                    <svg className={`w-4 h-4 mr-3 transition-colors duration-200 ${getTextColor('educational')}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                    </svg>
                    Educational Facilities
                  </div>
                </div>
                <div 
                  className={`px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer ${getTextColor('community')}`}
                  onMouseEnter={() => handleMouseEnter('community')}
                >
                  <div className="flex items-center">
                    <svg className={`w-4 h-4 mr-3 transition-colors duration-200 ${getTextColor('community')}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    Community Projects
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="mt-8 p-4 bg-gray-800 rounded-lg border border-gray-700">
              <h3 className="text-sm font-medium text-white mb-3">Contact Information</h3>
              <div className="space-y-2 text-xs text-gray-300">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  <span>Studio, 82 Dell Road, St Lucia, Brisbane, QLD 4067</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  <span>+61 7 3371 1175</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  <span>info@baarchitects.com.au</span>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default RightSidebar;
