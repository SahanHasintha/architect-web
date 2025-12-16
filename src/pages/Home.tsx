import React, { useState } from 'react';
import Hero from '../components/Hero';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedText from '../components/AnimatedText';
import ScrollGallery from '../components/ScrollGallery';
// import ScrollSlides from '../components/ScrollSlides';
import ResidentialPopup from '../components/ResidentialPopup';
import EducationalPopup from '../components/EducationalPopup';
import CommunityPopup from '../components/CommunityPopup';
import CustomerFeedback from '../components/CustomerFeedback';

/**
 * Home page component with hero section and animated content
 * Features scrollable sections with fade-in and slide-up animations
 */
const Home: React.FC = () => {
  // State for popup
  const [selectedCard, setSelectedCard] = useState<{
    title: string;
    description: string;
    image: string;
    details: string;
    type: 'service' | 'team';
    process?: Array<{
      step: number;
      title: string;
      description: string;
    }>;
    gallery?: string[];
  } | null>(null);

  // State for educational popup
  const [selectedEducationalCard, setSelectedEducationalCard] = useState<{
    title: string;
    description: string;
    image: string;
    gallery?: string[];
  } | null>(null);

  // State for community popup
  const [selectedCommunityCard, setSelectedCommunityCard] = useState<{
    title: string;
    description: string;
    image: string;
    gallery?: string[];
  } | null>(null);

  // Construction services data
  const cardData = [
    {
      title: "Residential",
      description: "THINKING ABOUT BUILDING YOUR OWN HOME OR RENOVATING?",
      image: "/Residential-01.jpg",
      details: "Whether you're dreaming of a custom single-family home or developing a multi-unit residential complex, our residential construction services bring your vision to life. We specialize in luxury homes, affordable housing, condominiums, and townhouse developments. Our approach combines traditional craftsmanship with modern building techniques, ensuring your home is not only beautiful but also energy-efficient and built to last. We understand that a home is more than just a building—it's where memories are made.",
      process: [
        {
          step: 1,
          title: "DEVELOP A BRIEF",
          description: "During this stage we will meet with you and discuss your needs and wants in a home, to assist you in forming your brief. During this time we will form a grasp on what your visions, expectations, timeframe and budget is for the process."
        },
        {
          step: 2,
          title: "DESIGN RESPONSE",
          description: "During this stage we will develop a design that responds to your brief and the site. You will be provided with sketches and diagrams to explain the main ideas of the project. Upon the completion of this phase we will move forward to design development."
        },
        {
          step: 3,
          title: "DESIGN DEVELOPMENT",
          description: "After approval of the design, BA Architects will continue to develop these designs further. During this stage we will evaluate the design in more detail against constrictions such as the budget, constructability and council regulations. Elevations, sections, perspectives and renders will be provided to you at this stage. Once you have approved the design, we will submit them for council approval."
        },
        {
          step: 4,
          title: "CONTRACT DOCUMENTATION",
          description: "During this stage very detailed and accurate drawings as well as specifications will be provided and submitted to council for building approval. Ready for the building phase!"
        },
        {
          step: 5,
          title: "CONSTRUCTION AND CONTRACT ADMINISTRATION",
          description: "During this stage we will inspect the works so that the project is built in accordance to the documents we have provided. We will act as an independent party to ensure that the construction contract is executed in accordance with the terms of the contract. This means we will help you to select your builder and carry out construction visits to ensure that the building is completed to the best standard. We will be with you every step of the way to ensure the best project outcome."
        }
      ],
      gallery: ["/Residential-01.jpg", "/Residential-02.jpg"]
    },
    {
      title: "Education",
      description: "Designing Inspiration Built Outcomes for Learning Environments",
      image: "/Educational-01.jpg",
      details: "Our educational construction services focus on creating inspiring learning environments that foster growth and development. We specialize in schools, universities, research facilities, and educational centers. Our team understands the unique requirements of educational spaces, from flexible classrooms to specialized laboratories and libraries. We work closely with educators and administrators to design and build facilities that enhance the learning experience and support educational excellence for generations to come."
    },
    {
      title: "Community",
      description: "Designing Inspiration Built Outcomes That Embraces Community Values",
      image: "/Community-01.jpg",
      details: "Our community construction services focus on creating spaces that bring people together and strengthen community bonds. We specialize in community centers, public facilities, recreational spaces, and mixed-use developments that serve diverse populations. Our approach emphasizes sustainability, accessibility, and cultural sensitivity to ensure every project reflects and enhances the unique character of the community it serves. We believe that well-designed community spaces are the foundation of thriving neighborhoods."
    }
  ];


  // Customer feedback data
  const customerFeedbacks = [
    {
      id: '1',
      name: 'IAN BIRCHALL',
      role: 'Suncare Group Projects: Brunswick Mall Pod, Brunswick Street and Harts Road Home, Indooroopilly, Brisbane',
      message: 'I was extremely pleased with BA Architects and their professionalism from the very beginning. Overall I received great value from the BA Architects personnel on both the Brunswick Mall Pod and our Harts Road Home designs. The spaces and layouts that Bruno and Greg came up with were great. I\'m really happy with the outcome. I can\'t think of anything I would change about the process. I was extremely happy with the design and quality of work produced. Bruno and the team\'s flexibility was an extremely important asset. Throughout the entire process the team remained open to the client\'s comments, which provided us with the best possible solution.'
    }
  ];

  // Gallery images for construction projects
  const galleryImages = [
    {
      id: '1',
      src: '/WorkInAction-01.jpg',
      alt: 'Educational architecture connecting learning visions with design',
      title: 'CONNECT LEARNING VISIONS WITH DESIGN AND SPACE',
      description: 'We bridge the gap between educational philosophy and physical space, creating environments that inspire learning, foster creativity, and support diverse teaching methodologies. Our designs ensure that every classroom, library, and common area enhances the educational experience.'
    },
    {
      id: '2',
      src: '/WorkInAction-02.jpg',
      alt: 'Community structures that enhance human values',
      title: 'CREATING COMMUNITY STRUCTURES THAT ENHANCE HUMAN VALUES',
      description: 'Our community-focused designs prioritize human connection, accessibility, and social interaction. We create spaces that bring people together, strengthen neighborhood bonds, and provide inclusive environments where everyone can thrive and contribute to their community.'
    },
    {
      id: '3',
      src: '/WorkInAction-03.jpg',
      alt: 'Future home design and architecture',
      title: 'WE DESIGN YOUR FUTURE HOME',
      description: 'Every home we design is a reflection of your unique lifestyle, aspirations, and dreams. We combine innovative design principles with sustainable practices to create spaces that not only meet your current needs but adapt and grow with your family throughout the years.'
    }
  ];

  // Featured projects data - Card layout style
  // const processSlides = [
  //   {
  //     id: '1',
  //     image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  //     title: 'Modern Office Complex',
  //     description: 'A contemporary workspace designed for creativity and collaboration.',
  //     details: ''
  //   },
  //   {
  //     id: '2',
  //     image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  //     title: 'Mixed-Use Community',
  //     description: 'Vibrant neighborhood blending residential and commercial spaces.',
  //     details: ''
  //   },
  //   {
  //     id: '3',
  //     image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  //     title: 'Vertical Garden Tower',
  //     description: 'Sustainable high-rise development with integrated green spaces.',
  //     details: ''
  //   },
  //   {
  //     id: '4',
  //     image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  //     title: 'Historic Renovation',
  //     description: 'Luxury residences preserving architectural heritage and character.',
  //     details: ''
  //   }
  // ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        animatedTexts={[
          "WE SHAPE LIMITLESS IDEAS",
          "WE BUILD UNSEEN POTENTIALS", 
          "WE CREATE WHAT OTHERS CAN'T SEE",
          "WE ARE BA CONSTRUCTORS",
          "WE CONSTRUCT BEYOND EXPECTATIONS"
        ]}
        backgroundVideo="/background_video_02.mp4"
      />

      {/* Gallery Section - Moved to top */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <AnimatedText className="text-center mb-12" animation="slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Work in Action
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our portfolio of completed construction projects. As you scroll, 
              witness the quality and craftsmanship that defines BuildCraft Pro.
            </p>
          </AnimatedText>

          <div className="mt-16">
            <ScrollGallery 
              images={galleryImages}
              autoScrollSpeed={2000}
              className="mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Award Winning Architects Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <AnimatedText className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Award winning architects
              </h2>
              <p className="text-xl text-gray-600 font-medium">
                We connect people with design aspirations
              </p>
            </AnimatedText>
          </div>

          <div className="max-w-6xl mx-auto">
            <AnimatedText className="text-center mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                BA Architects works with and specialises in <span className="font-semibold text-blue-600 relative inline-block animate-pulse" style={{ animationDelay: '0.3s' }}>education</span>, <span className="font-semibold text-green-600 relative inline-block animate-pulse" style={{ animationDelay: '0.6s' }}>residential</span> and <span className="font-semibold text-purple-600 relative inline-block animate-pulse" style={{ animationDelay: '0.9s' }}>community</span> architecture in Australia. Through innovation and collaboration we focus on architecture that connects people with structure and space.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Our focus and passion is on creating memorable, innovative and sustainable design solutions that surpass the initial client expectations. Our mantra is to think outside the box, absorb technology and educate the client on all possibilities for the project.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                We are based in <span className="font-semibold text-gray-800">St Lucia, Brisbane</span>. If you can't make it to our office for consultation don't worry we can bring our design expertise to you.
              </p>
            </AnimatedText>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 text-center">
              <AnimatedText>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                  Your success is our success
                </h3>
                <p className="text-lg text-gray-600">
                  We're committed to delivering exceptional results that exceed your expectations and create lasting value for your community.
                </p>
              </AnimatedText>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Process Section */}
      {/* <ScrollSlides 
        slides={processSlides}
        className="bg-gradient-to-b from-gray-50 to-gray-100"
      /> */}

      {/* About Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-100">
          <div className="max-w-7xl mx-auto">
            <AnimatedText className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our Services
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                From foundation to finish, we bring expertise, quality, and reliability to every construction project. 
                Our experienced team delivers exceptional results that stand the test of time.
              </p>
            </AnimatedText>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {cardData.map((card, index) => (
                <div
                  key={index}
                  onClick={() => {
                    if (card.title === "Education") {
                      setSelectedEducationalCard({
                        title: card.title,
                        description: card.description,
                        image: card.image,
                        gallery: card.gallery
                      });
                    } else if (card.title === "Community") {
                      setSelectedCommunityCard({
                        title: card.title,
                        description: card.description,
                        image: card.image,
                        gallery: card.gallery
                      });
                    } else {
                      setSelectedCard({
                        title: card.title,
                        description: card.description,
                        image: card.image,
                        details: card.details,
                        type: 'service',
                        process: card.process,
                        gallery: card.gallery
                      });
                    }
                  }}
                  className="cursor-pointer"
                >
                  <AnimatedCard
                    title={card.title}
                    description={card.description}
                    image={card.image}
                    delay={index * 200}
                    variant={index === 1 ? 'featured' : 'default'}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* Customer Feedback Section */}
      <CustomerFeedback feedbacks={customerFeedbacks} />

      {/* Residential Popup */}
      {selectedCard && (
        <ResidentialPopup
          isOpen={!!selectedCard}
          onClose={() => setSelectedCard(null)}
          title={selectedCard.title}
          description={selectedCard.description}
          image={selectedCard.image}
          details={selectedCard.details}
          process={selectedCard.process}
          gallery={selectedCard.gallery}
        />
      )}

      {/* Educational Popup */}
      {selectedEducationalCard && (
        <EducationalPopup
          isOpen={!!selectedEducationalCard}
          onClose={() => setSelectedEducationalCard(null)}
          title={selectedEducationalCard.title}
          description={selectedEducationalCard.description}
          image={selectedEducationalCard.image}
          gallery={selectedEducationalCard.gallery}
        />
      )}

      {/* Community Popup */}
      {selectedCommunityCard && (
        <CommunityPopup
          isOpen={!!selectedCommunityCard}
          onClose={() => setSelectedCommunityCard(null)}
          title={selectedCommunityCard.title}
          description={selectedCommunityCard.description}
          image={selectedCommunityCard.image}
          gallery={selectedCommunityCard.gallery}
        />
      )}
    </div>
  );
};

export default Home;
