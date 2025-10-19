import React from 'react'
import { Code,Database,Globe,Smartphone } from 'lucide-react';
const Skills = () => {
      const skills = [
    { name: 'JavaScript', level: 85, icon: <Code className="w-6 h-6" /> },
    { name: 'Java', level: 90, icon: <Code className="w-6 h-6" /> },
    { name: 'React', level: 77, icon: <Code className="w-6 h-6" /> },
    { name: 'Node.js', level: 80, icon: <Database className="w-6 h-6" /> },
    { name: 'Python', level: 75, icon: <Code className="w-6 h-6" /> },
    { name: 'MongoDB', level: 75, icon: <Database className="w-6 h-6" /> },
    { name: 'MySQL', level: 75, icon: <Database className="w-6 h-6" /> },
    // { name: 'React Native', level: 60, icon: <Smartphone className="w-6 h-6" /> }
  ];
  return (
          <section id="skills" className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Technical</span>
              <span className="text-yellow-400"> Skills</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Constantly evolving skill set focused on modern web technologies and best practices
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 hover:border-yellow-400/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-yellow-400">{skill.icon}</div>
                    <span className="text-xl font-semibold">{skill.name}</span>
                  </div>
                  <span className="text-yellow-400 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Skills
