import React, { useState, useEffect } from 'react';
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import healthLogo from './utils/health.png'
import foodLogo from './utils/food.png'
import disLogo from './utils/dis.png'
import chatLogo from './utils/chat.png'
import ticketLogo from './utils/ticket.png'


const Projects = () => {
     const [currentIndex, setCurrentIndex] = useState(0);
     const [itemsPerView, setItemsPerView] = useState(3);
      const projects = [
    {
      title: 'Health Care Application',
      description: 'Full-stack health care solution with React frontend and Node.js backend',
      tech: ['React', 'Node.js', 'MongoDB'],
      image: healthLogo,
      github: import.meta.env.HEALTHCARE,
      live: '#'
    },
    {
      title: 'Disaster Management App',
      description: 'Disaster management platform designed to monitor, predict, and respond to natural and human-made disasters',
      tech: ['React', 'Firebase', 'Redux','Node.js'],
      image: disLogo,
      github: import.meta.env.DRAIS,
      live: '#'
    },
    {
      title: 'Food Chat Bot',
      description: 'Intelligent chatbot using natural language processing and machine learning to recive and monitor orders',
      tech: ['DialogFlow','Python', 'TensorFlow', 'Flask', 'NLP'],
      image: foodLogo,
      github: import.meta.env.FOOD,
      live: '#'
    },
    {
      title: 'Decentralized Ticketing application',
      description: 'Exclusive web 3.0 based ticketing platform',
      tech: ['Solidity','Avalanche testnet', 'React'],
      image: ticketLogo,
      github: import.meta.env.Ticket,
      live: '#'
    },
    {
      title: 'Real Time Chat App',
      description: 'Peer to peer chatting application using websocket technology',
      tech: ['Websocket','SpringBoot','Thymeleaf'],
      image: chatLogo,
      github: import.meta.env.CHAT,
      live: '#'
    }
  ];



  //carousel effect
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex >= projects.length - itemsPerView ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [projects.length, itemsPerView]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= projects.length - itemsPerView ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex <= 0 ? projects.length - itemsPerView : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
 <section id="projects" className="py-20" style={{ background: 'linear-gradient(135deg, #25064c 0%, #36175e 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Featured</span>
            <span className="text-yellow-400"> Projects</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and contributions to the tech community
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                width: `${(projects.length / itemsPerView) * 100}%`
              }}
            >
              {projects.map((project, index) => (
                <div 
                  key={index} 
                  className="flex-shrink-0 px-4"
                  style={{ width: `${100 / projects.length}%` }}
                >
                  <div className="bg-black/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-yellow-400/50 transition-all duration-300 group h-full">
                    <div className="relative overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                      <p className="text-gray-300 text-sm">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <span key={techIndex} className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex space-x-4 pt-4">
                        <a href={project.github} className="flex items-center space-x-2 text-gray-400 hover:text-yellow-400 transition-colors">
                          <Github className="w-5 h-5" />
                          <span>Code</span>
                        </a>
                        <a href={project.live} className="flex items-center space-x-2 text-gray-400 hover:text-yellow-400 transition-colors">
                          <ExternalLink className="w-5 h-5" />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-sm border border-gray-700 hover:border-yellow-400/50 transition-all duration-300 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-sm border border-gray-700 hover:border-yellow-400/50 transition-all duration-300 z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {Array.from({ length: Math.ceil(projects.length - itemsPerView + 1) }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'bg-yellow-400 scale-125'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <button className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-yellow-400/25">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}

export default Projects
