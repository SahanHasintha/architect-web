import React, { useState } from 'react';
import Hero from '../components/Hero';
import AnimatedText from '../components/AnimatedText';
import AnimatedCard from '../components/AnimatedCard';
import TeamPopup from '../components/TeamPopup';

/**
 * About Us page component with placeholder content
 * Features team information and company values
 */
const AboutUs: React.FC = () => {
  // State for popup
  const [selectedMember, setSelectedMember] = useState<{
    title: string;
    description: string;
    image: string;
    details: string;
    type: 'service' | 'team';
  } | null>(null);

  const teamMembers = [
    {
      title: "Robert BuildCraft",
      description: "CEO & Founder - Third-generation builder with 30+ years of construction experience and a commitment to excellence.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      details: "Robert BuildCraft brings over three decades of construction expertise to every project. As a third-generation builder, he learned the trade from his father and grandfather, developing a deep understanding of both traditional craftsmanship and modern construction techniques. Robert holds a Master's degree in Construction Management and is certified in multiple safety and quality standards. His leadership has guided BuildCraft Pro through significant growth while maintaining the family values of integrity, quality, and community service that have defined the company for generations."
    },
    {
      title: "Sarah Martinez",
      description: "Project Manager - Licensed engineer overseeing all construction projects with precision and attention to detail.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      details: "Sarah Martinez is a licensed Professional Engineer with 15 years of experience in construction project management. She holds a Bachelor's degree in Civil Engineering and an MBA in Project Management. Sarah is responsible for overseeing all aspects of project execution, from initial planning and budgeting to final delivery. Her meticulous attention to detail and strong communication skills ensure that every project runs smoothly and meets the highest quality standards. Sarah is also certified in LEED construction practices and sustainable building techniques."
    },
    {
      title: "Mike Thompson",
      description: "Site Supervisor - Master craftsman ensuring quality workmanship and safety standards on every job site.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      details: "Mike Thompson is a master craftsman with 25 years of hands-on construction experience. He began his career as an apprentice carpenter and worked his way up through every trade, developing comprehensive knowledge of all aspects of construction. Mike is responsible for on-site supervision, quality control, and safety compliance. He holds multiple trade certifications and is OSHA 30-hour certified. Mike's dedication to craftsmanship and his ability to mentor younger workers make him an invaluable part of the BuildCraft Pro team. His attention to detail ensures that every project meets the company's exacting standards."
    }
  ];

  const values = [
    {
      title: "Craftsmanship",
      description: "We take pride in our work, ensuring every detail meets our exacting standards of quality and durability."
    },
    {
      title: "Safety First",
      description: "Safety is our top priority. We maintain rigorous safety protocols to protect our workers and clients."
    },
    {
      title: "Reliability",
      description: "We deliver on our promises, completing projects on time and within budget, every time."
    },
    {
      title: "Community",
      description: "As a local company, we're committed to building stronger communities through quality construction."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <Hero
        animatedTexts={["ABOUT BA ARCHITECTS"]}
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      />

      {/* Main Content */}
      <div className="bg-slate-100">
        {/* Story Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <AnimatedText className="text-center mb-12" animation="slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Our Legacy
              </h2>
            </AnimatedText>
          
          <div className="space-y-8">
            <AnimatedText animation="slide-up" delay={200}>
              <p className="text-lg text-gray-600 leading-relaxed">
                Founded in 1985 by Robert BuildCraft Sr., our company began with a simple mission: to build 
                structures that stand the test of time while serving our community with integrity and excellence. 
                What started as a small family business has grown into one of the region's most trusted construction companies.
              </p>
            </AnimatedText>
            
            <AnimatedText animation="slide-up" delay={400}>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we work with clients ranging from homeowners to major corporations, 
                bringing three generations of construction expertise to every project. From residential homes 
                to commercial complexes, we continue our tradition of quality craftsmanship and reliable service.
              </p>
            </AnimatedText>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
            <AnimatedText className="text-center mb-12" animation="slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Meet Our Leadership Team
              </h2>
              <p className="text-lg text-gray-600">
                Experienced professionals dedicated to construction excellence
              </p>
            </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                onClick={() => setSelectedMember({
                  title: member.title,
                  description: member.description,
                  image: member.image,
                  details: member.details,
                  type: 'team'
                })}
                className="cursor-pointer"
              >
                <AnimatedCard
                  title={member.title}
                  description={member.description}
                  image={member.image}
                  delay={index * 200}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
        <div className="max-w-7xl mx-auto">
            <AnimatedText className="text-center mb-12" animation="slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600">
                The foundation principles that guide every construction project
              </p>
            </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            {values.map((value, index) => (
              <AnimatedText
                key={index}
                className="bg-white p-8 rounded-lg shadow-lg border border-slate-200"
                animation="slide-up"
                delay={index * 150}
              >
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </AnimatedText>
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* Contact CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="max-w-4xl mx-auto text-center">
            <AnimatedText className="text-white" animation="fade-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Building?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Let's discuss your construction project and turn your vision into reality
              </p>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 transform hover:scale-105">
                Get Free Estimate
              </button>
            </AnimatedText>
        </div>
      </section>

      {/* Team Member Popup */}
      {selectedMember && (
        <TeamPopup
          isOpen={!!selectedMember}
          onClose={() => setSelectedMember(null)}
          title={selectedMember.title}
          description={selectedMember.description}
          image={selectedMember.image}
          details={selectedMember.details}
        />
      )}
    </div>
  );
};

export default AboutUs;
