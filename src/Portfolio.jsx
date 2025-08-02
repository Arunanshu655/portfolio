import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Database, Globe, Smartphone, Gamepad2, Camera, Music, Book, ExternalLink, Download } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Portfolio = () => {

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Navigation */}
       <Navbar/>

      {/* Hero/About Section */}
      <Hero/>

      {/* Skills Section */}

      <Skills/>
      {/* Projects Section */}
      <Projects/>

      {/* Hobbies Section */}
      <Hobbies/>

      {/* Contact Section */}
      <Contact/>

      {/* Footer */}
      <Footer/>
    </div>
  );
};

export default Portfolio;