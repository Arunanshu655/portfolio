import React from 'react'
import { Download } from 'lucide-react';
import me from './utils/me.png'
const Hero = () => {
      const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
          <section id="about" className="min-h-screen flex items-center pt-20" style={{ background: 'linear-gradient(135deg, #25064c 0%, #36175e 100%)' }}>
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="text-white">Arunanshu</span>
                <span className="text-yellow-400"> Dey</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-yellow-400 font-light">
                Full Stack Developer & Tech Enthusiast
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Passionate about creating innovative solutions through code. With 1+ years of experience 
                in web development and Machine Learning, I specialize in building scalable applications and exploring cutting-edge 
                technologies. Always eager to learn and contribute to exciting projects.
              </p>
               <div className="flex space-x-4 pt-4">
                <a 
                  href="/cv/Resume_Arunanshu_Dey.pdf" 
                  download="Resume_Arunanshu_Dey.pdf"
                  className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center space-x-2 no-underline"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Resume</span>
                </a>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors"
                >
                  Contact Me
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 p-1 overflow-visible">
  <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden flex items-center justify-center">
    {/* Image container with overflow */}
    <div className="absolute w-full h-full flex items-center justify-center">
      <img 
        src={me} 
        alt="Profile" 
        className="w-[110%] h-[110%] object-cover -mt-20" 
        style={{ 
          clipPath: 'circle(47% at 50% 53%)',
          transform: 'translateY(1%)'
        }}
      />
    </div>
  </div>
</div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full animate-pulse opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-yellow-400 rounded-full animate-pulse opacity-30"></div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Hero
