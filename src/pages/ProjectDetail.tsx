import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

interface ProjectData {
  id: string;
  image: string;
  title: string;
  description: string;
  details: string;
  location?: string;
  completedDate?: string;
  category?: string;
}

/**
 * Project detail page component
 * Displays detailed information about a specific project
 */
const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Mock project data - in a real app, this would come from an API
  const projects: ProjectData[] = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Modern Office Complex',
      description: 'A contemporary workspace designed for creativity and collaboration.',
      details: 'This state-of-the-art office complex features sustainable design elements, energy-efficient systems, and flexible workspaces. The project includes 50,000 sq ft of office space, underground parking, and landscaped outdoor areas. Built with modern materials and cutting-edge technology.',
      location: 'Downtown Business District',
      completedDate: '2024-03-15',
      category: 'Commercial'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Mixed-Use Community',
      description: 'Vibrant neighborhood blending residential and commercial spaces.',
      details: 'A comprehensive mixed-use development featuring residential units, retail spaces, and community amenities. The project includes 200 residential units, 50,000 sq ft of retail space, and extensive green areas. Designed with sustainability and community connectivity in mind.',
      location: 'Urban Development Zone',
      completedDate: '2024-01-20',
      category: 'Mixed-Use'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Vertical Garden Tower',
      description: 'Sustainable high-rise development with integrated green spaces.',
      details: 'An innovative residential tower featuring vertical gardens, solar panels, and rainwater harvesting systems. The 30-story building includes 150 luxury units, rooftop amenities, and extensive green infrastructure. A model for sustainable urban living.',
      location: 'Green City District',
      completedDate: '2023-11-10',
      category: 'Residential'
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Historic Renovation',
      description: 'Luxury residences preserving architectural heritage and character.',
      details: 'A careful restoration and renovation of a historic building, converting it into luxury residential units while preserving its architectural character. The project involved structural reinforcement, modern amenities integration, and careful restoration of original features.',
      location: 'Historic District',
      completedDate: '2023-09-05',
      category: 'Renovation'
    }
  ];

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <p className="text-gray-600 mb-8">The project you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              Back to Projects
            </button>
            <div className="text-sm text-gray-500">
              Project #{project.id.padStart(2, '0')}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-slate-800 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Project Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-slate-800">{project.category}</div>
                <div className="text-sm text-gray-600">Project Type</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-slate-800">
                  {project.completedDate ? new Date(project.completedDate).getFullYear() : '2024'}
                </div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {project.description}
              </p>
            </div>

            {/* Project Details */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Project Details</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {project.details}
              </p>

              {/* Project Info */}
              <div className="space-y-4">
                {project.location && (
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Location</div>
                      <div className="text-gray-600">{project.location}</div>
                    </div>
                  </div>
                )}

                {project.completedDate && (
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Completed</div>
                      <div className="text-gray-600">
                        {new Date(project.completedDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-slate-800 text-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Interested in Similar Projects?</h3>
              <p className="text-slate-300 mb-4">
                Let's discuss how we can bring your vision to life with our expertise and quality craftsmanship.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="bg-white text-slate-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
                  Get Free Quote
                </button>
                <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-slate-800 transition-colors duration-200">
                  View Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
