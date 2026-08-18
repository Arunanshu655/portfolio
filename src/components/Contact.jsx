import {React,useState,useEffect,useRef} from 'react'
import { Github, Linkedin, Mail, Phone, MapPin,Code, Database, Globe, Smartphone, Gamepad2, Camera, Music, Book, ExternalLink, Download } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const formRef = useRef();


    const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
      const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    try {
      // EmailJS integration (you'll need to replace these with your actual values)
      const result = await emailjs.send(
        `${import.meta.env.VITE_SERVICE_ID}`,
        `${import.meta.env.VITE_TEMPLATE_ID}`,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Arunanshu Dey'
        },
        `${import.meta.env.VITE_PUBLIC_KEY}`
      );

      // For demo purposes, we'll simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitStatus('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
        console.log("sending error : ", error)
      setSubmitStatus('Failed to send message. Please try again or contact me directly.');
    }

    setIsSubmitting(false);
  };
  return (
      <section id="contact" className="py-20" style={{ background: 'linear-gradient(135deg, #25064c 0%, #36175e 100%)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Let's</span>
              <span className="text-yellow-400"> Connect</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Ready to collaborate or discuss exciting opportunities? I'd love to hear from you!
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-yellow-400 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Email</h3>
                  <p className="text-gray-300">{import.meta.env.VITE_EMAIL}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-yellow-400 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Phone</h3>
                  <p className="text-gray-300">{import.meta.env.VITE_PHONE}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-yellow-400 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Location</h3>
                  <p className="text-gray-300">{import.meta.env.VITE_LOCATION}</p>
                </div>
              </div>
              <div className="flex space-x-6 pt-6">
                <a href={import.meta.env.VITE_GIT} target="_blank" className="flex flex-col items-center bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-lg transition-colors">
                  <Github className="w-6 h-6" />
                  <span className="text-xs mt-1">GitHub</span>
                </a>
                <a href={import.meta.env.VITE_LINKDIN} target="_blank" className="flex flex-col items-center bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-lg transition-colors">
                  <Linkedin className="w-6 h-6" />
                  <span className="text-xs mt-1">Linkdin</span>
                </a>
                <a href={import.meta.env.VITE_LEETCODE} target="_blank" className="flex flex-col items-center bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-lg transition-colors">
                  <Code className="w-6 h-6" />
                  <span className="text-xs mt-1">LeetCode</span>
                </a>
                <a href={import.meta.env.VITE_GFG} target="_blank" className="flex flex-col items-center bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-lg transition-colors">
                  <Code className="w-6 h-6" />
                  <span className="text-xs mt-1">GFG</span>
                </a>
                <a href="https://codeforces.com/profile/codeAru" target="_blank" className="flex flex-col items-center bg-gray-800 hover:bg-yellow-400 hover:text-black p-3 rounded-lg transition-colors">
                  <Code className="w-6 h-6" />
                  <span className="text-xs mt-1">Codeforce</span>
                </a>
              </div>
            </div>
            <div className="bg-black/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700">
              <div className="space-y-6">
                <div>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <textarea 
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your Message"
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none transition-colors resize-none"
                    required
                  ></textarea>
                </div>
                
                {submitStatus && (
                  <div className={`p-3 rounded-lg text-center ${
                    submitStatus.includes('successfully') 
                      ? 'bg-green-900/50 text-green-400 border border-green-500' 
                      : 'bg-red-900/50 text-red-400 border border-red-500'
                  }`}>
                    {submitStatus}
                  </div>
                )}
                
                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    isSubmitting 
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                      : 'bg-yellow-400 text-black hover:bg-yellow-300'
                  }`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Contact
