import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectsClick: () => void;
  onCloseProjectsDrawer?: () => void;
}

/**
 * Mobile sidebar menu component
 * Slides in from the left when opened
 */
const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onProjectsClick, onCloseProjectsDrawer }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const handleProjectsClick = () => {
    onProjectsClick();
    onClose(); // Close sidebar when opening projects drawer
  };

  const handleNavClick = () => {
    onClose(); // Close sidebar when navigating
    if (onCloseProjectsDrawer) {
      onCloseProjectsDrawer(); // Also close projects drawer if open
    }
    // Scroll to top when navigating to a new page with a small delay
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-black border-r border-gray-800 shadow-lg transform transition-transform duration-300 ease-out z-50 md:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <div className="flex items-center">
              <img 
                src="/BAAcrhitectsLogo.png" 
                alt="BA Architects Logo" 
                className="w-40 h-40 object-contain py-1"
              />
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-200 hover:text-white hover:bg-gray-800 rounded-lg focus:outline-none transition-colors duration-200"
              aria-label="Close menu"
            >
              <svg
                className="h-5 w-5"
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
          <nav className="flex-1 px-6 py-6">
            <div className="space-y-2">
              <Link
                to="/"
                onClick={handleNavClick}
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive('/') 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-200 hover:text-white hover:bg-gray-800'
                }`}
              >
                <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
                Home
              </Link>
              <Link
                to="/about"
                onClick={handleNavClick}
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive('/about') 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-200 hover:text-white hover:bg-gray-800'
                }`}
              >
                <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                About Us
              </Link>
              <button
                onClick={handleProjectsClick}
                className="flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-200 hover:text-white hover:bg-gray-800 transition-colors duration-200"
              >
                <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <span>Our Projects</span>
                <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
            
            {/* CTA Section */}
            <div className="mt-8 p-4 bg-gray-800 rounded-lg border border-gray-700">
              <h3 className="text-sm font-medium text-white mb-2">Ready to build?</h3>
              <p className="text-xs text-gray-300 mb-3">Get your free construction quote today</p>
              <Link
                to="/quote"
                onClick={handleNavClick}
                className="block w-full bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-black text-center"
              >
                Get Quote
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
