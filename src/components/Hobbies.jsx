import React from 'react'
import { Gamepad2, Camera, Music, Book, Keyboard,NotebookPen,ChefHat } from 'lucide-react';

const Hobbies = () => {
      const hobbies = [
    { name: 'Coding', icon: <Keyboard className='w-8 h-8'/>, description: 'Problem solving using DSA ,Competitive programming' },
    { name: 'Cooking', icon: <ChefHat className="w-8 h-8" />, description: 'cooking new new dishes , mainly evening snacks' },
    { name: 'Sketching', icon: <NotebookPen className="w-8 h-8" />, description: 'Creative expression , portrait sketching through pencil' },
    { name: 'Gaming', icon: <Gamepad2 className="w-8 h-8" />, description: 'Open World Adventure type game \n .' },
    { name: 'Photography', icon: <Camera className="w-8 h-8" />, description: 'Digital photography and image editing         ' }
  ];
  return (
          <section id="hobbies" className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Hobbies &</span>
              <span className="text-yellow-400"> Interests</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Beyond studies, I explore various creative and technical pursuits
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {hobbies.map((hobby, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl border border-gray-700 hover:border-yellow-400/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-60">
  <div className="text-yellow-400 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
    {hobby.icon}
  </div>
  <h3 className="text-xl font-bold mb-3 text-white">{hobby.name}</h3>
  <p className="text-gray-400 text-sm line-clamp-4">{hobby.description}</p>
</div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Hobbies
