import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import ProjectsDrawer from './ProjectsDrawer';
import RightSidebar from './RightSidebar';

/**
 * Responsive navigation bar component
 * Shows full navbar on desktop and hamburger menu on mobile
 */
const Navbar: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProjectsDrawerOpen, setIsProjectsDrawerOpen] = useState(false);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
  const [isInHeroSection, setIsInHeroSection] = useState(true);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const toggleProjectsDrawer = () => {
    setIsProjectsDrawerOpen(!isProjectsDrawerOpen);
  };

  const closeProjectsDrawer = () => {
    setIsProjectsDrawerOpen(false);
  };

  const toggleRightSidebar = () => {
    setIsRightSidebarOpen(!isRightSidebarOpen);
  };

  const closeRightSidebar = () => {
    setIsRightSidebarOpen(false);
  };

  const handleNavClick = () => {
    // Close projects drawer and right sidebar when navigating
    if (isProjectsDrawerOpen) {
      setIsProjectsDrawerOpen(false);
    }
    if (isRightSidebarOpen) {
      setIsRightSidebarOpen(false);
    }
    // Scroll to top when navigating to a new page with a small delay
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const isActive = (path: string) => location.pathname === path;

  // Intersection Observer to detect Hero section
  useEffect(() => {
    const heroSection = document.querySelector('section[class*="h-screen"]');
    if (!heroSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the hero section is not intersecting (not visible), user has scrolled past it
        setIsInHeroSection(entry.isIntersecting);
      },
      {
        threshold: 0.1, // Trigger when 10% of the hero section is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before the hero section is fully out of view
      }
    );

    observer.observe(heroSection);

    return () => {
      observer.disconnect();
    };
  }, [location.pathname]); // Re-run when route changes

  return (
    <>
      <nav className="fixed w-full top-0 z-50 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo/Brand */}
            <div className="flex-shrink-0">
              <Link 
                to="/" 
                onClick={handleNavClick}
                className="hover:scale-105 transition-all duration-300"
              >
                <img 
                  src="/BAAcrhitectsLogo.png" 
                  alt="BA Architects Logo" 
                  className="w-40 h-16 md:w-48 md:h-20 object-contain"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                <Link
                  to="/"
                  onClick={handleNavClick}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-wide rounded-lg transition-all duration-300 hover:scale-105 ${
                    isActive('/') 
                      ? (isInHeroSection ? 'bg-black text-white' : 'bg-black text-white') 
                      : (isInHeroSection ? 'bg-black text-white hover:bg-gray-800' : 'bg-black text-white hover:bg-gray-800')
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  onClick={handleNavClick}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-wide rounded-lg transition-all duration-300 hover:scale-105 ${
                    isActive('/about') 
                      ? (isInHeroSection ? 'bg-black text-white' : 'bg-black text-white') 
                      : (isInHeroSection ? 'bg-black text-white hover:bg-gray-800' : 'bg-black text-white hover:bg-gray-800')
                  }`}
                >
                  About Us
                </Link>
                <button
                  onClick={toggleProjectsDrawer}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-wide rounded-lg transition-all duration-300 hover:scale-105 flex items-center space-x-2 ${
                    isProjectsDrawerOpen
                      ? (isInHeroSection ? 'bg-black text-white' : 'bg-black text-white')
                      : (isInHeroSection ? 'bg-black text-white hover:bg-gray-800' : 'bg-black text-white hover:bg-gray-800')
                  }`}
                >
                  <span>Our Projects</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
                
                {/* CTA Button */}
                <Link
                  to="/quote"
                  onClick={handleNavClick}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-wide rounded-lg transition-all duration-300 hover:scale-105 focus:outline-none ${
                    isActive('/quote')
                      ? (isInHeroSection ? 'bg-black text-white' : 'bg-black text-white')
                      : (isInHeroSection ? 'bg-black text-white hover:bg-gray-800' : 'bg-black text-white hover:bg-gray-800')
                  }`}
                >
                  Get Quote
                </Link>
                
                {/* Right Sidebar Toggle Button */}
                <button
                  onClick={toggleRightSidebar}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-wide rounded-lg transition-all duration-300 hover:scale-105 focus:outline-none ${
                    isRightSidebarOpen
                      ? (isInHeroSection ? 'bg-gray-800 text-white' : 'bg-gray-800 text-white')
                      : (isInHeroSection ? 'bg-black text-white hover:bg-gray-800' : 'bg-black text-white hover:bg-gray-800')
                  }`}
                  aria-label="Toggle menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleSidebar}
                className={`px-4 py-2 rounded-lg hover:scale-105 focus:outline-none transition-all duration-300 ${
                  isInHeroSection 
                    ? 'bg-black text-white hover:bg-gray-800' 
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
                aria-label="Toggle menu"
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
                  <path d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar for mobile */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={closeSidebar} 
        onProjectsClick={toggleProjectsDrawer}
        onCloseProjectsDrawer={closeProjectsDrawer}
      />
      
      {/* Projects Drawer */}
      <ProjectsDrawer 
        isOpen={isProjectsDrawerOpen} 
        onClose={closeProjectsDrawer} 
      />
      
      {/* Right Sidebar */}
      <RightSidebar 
        isOpen={isRightSidebarOpen} 
        onClose={closeRightSidebar} 
      />
    </>
  );
};

export default Navbar;
