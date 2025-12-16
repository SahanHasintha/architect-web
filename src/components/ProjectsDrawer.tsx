import React from 'react';

interface ProjectsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'completed';
  completedDate: string;
}

/**
 * Right-side drawer component for displaying completed projects
 * Slides in from the right with smooth animations
 */
const ProjectsDrawer: React.FC<ProjectsDrawerProps> = ({ isOpen, onClose }) => {
  // Construction project data
  const completedProjects: Project[] = [
    {
      id: '1',
      name: 'Skyline Office Complex',
      description: '15-story commercial building with modern glass facade and sustainable design features.',
      status: 'completed',
      completedDate: '2024-01-15'
    },
    {
      id: '2',
      name: 'Riverside Residential',
      description: '50-unit luxury apartment complex with amenities and underground parking.',
      status: 'completed',
      completedDate: '2024-02-28'
    },
    {
      id: '3',
      name: 'Metro Shopping Center',
      description: '200,000 sq ft retail complex with anchor stores and dining establishments.',
      status: 'completed',
      completedDate: '2024-03-20'
    },
    {
      id: '4',
      name: 'Greenfield Hospital',
      description: 'State-of-the-art medical facility with 150 beds and advanced equipment.',
      status: 'completed',
      completedDate: '2024-04-10'
    },
    {
      id: '5',
      name: 'Industrial Warehouse',
      description: '100,000 sq ft distribution center with automated systems and loading docks.',
      status: 'completed',
      completedDate: '2024-05-05'
    }
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black z-40 transition-all duration-300 ease-out ${
          isOpen ? 'bg-opacity-50 pointer-events-auto' : 'bg-opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white border-l border-slate-200 shadow-xl transform transition-all duration-300 ease-out z-50 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className={`flex items-center justify-between p-6 border-b border-slate-200 bg-slate-50 transition-all duration-300 ${
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
          style={{ transitionDelay: isOpen ? '100ms' : '0ms' }}
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <h2 className="text-lg font-semibold text-slate-800">Our Projects</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg focus:outline-none transition-colors duration-200"
              aria-label="Close projects drawer"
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

          {/* Projects List */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4">
              {completedProjects.map((project, index) => (
                <div
                  key={project.id}
                  className={`bg-slate-50 rounded-lg p-4 border border-slate-200 hover:border-slate-300 transition-all duration-200 transform hover:scale-[1.02] ${
                    isOpen ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ 
                    animationDelay: isOpen ? `${index * 100}ms` : '0ms',
                    transitionDelay: isOpen ? `${index * 50}ms` : '0ms'
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-slate-800">{project.name}</h3>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                      Built
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center text-xs text-slate-500">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    Built on {new Date(project.completedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className={`p-6 border-t border-slate-200 bg-slate-50 transition-all duration-300 ${
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: isOpen ? '400ms' : '0ms' }}
          >
            <div className="text-center">
              <p className="text-sm text-slate-600 mb-3">
                {completedProjects.length} construction projects built successfully
              </p>
              <button className="w-full bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 transform hover:scale-[1.02]">
                View All Projects
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectsDrawer;
