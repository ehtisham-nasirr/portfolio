import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    protocol: 'Security Audit',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleTransmit = () => {
    const { name, email, protocol, message } = formData;
    if (!name || !email || !message) {
      alert("Please fill in all identity and payload fields.");
      return;
    }

    const subject = encodeURIComponent(`Project Inquiry: ${protocol} - from ${name}`);
    const body = encodeURIComponent(
      `Identity: ${name}\nComms: ${email}\nProtocol: ${protocol}\n\nPayload:\n${message}`
    );
    
    // Using mailto to fulfill the requirement of mailing the details
    window.location.href = `mailto:ehtishamOfficials@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden scroll-mt-32">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon-green/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Establish <span className="text-neon-green">Connection</span>
            </h2>
            <p className="text-gray-400 mb-12 text-lg">
              Ready to secure your infrastructure or build the next breakthrough platform? 
              Encrypted channels are open.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-neon-green border border-white/10 group-hover:border-neon-green transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href="mailto:ehtishamOfficials@gmail.com" className="text-white font-medium hover:text-neon-green transition-colors">
                    ehtishamOfficials@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-neon-emerald border border-white/10 group-hover:border-neon-emerald transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Secure Line</p>
                  <a href="tel:+923040550566" className="text-white font-medium hover:text-neon-green transition-colors">
                    +92 304 055 0566
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 group-hover:border-neon-green transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Base</p>
                  <p className="text-white font-medium">Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-neon-green/30 transition-colors bg-black/40"
          >
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleTransmit(); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Identity</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-black/60 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green transition-colors"
                    placeholder="Full Name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Comms</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-black/60 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green transition-colors"
                    placeholder="Email Address"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="protocol" className="block text-sm font-medium text-gray-400 mb-2">Protocol</label>
                <select 
                  id="protocol" 
                  value={formData.protocol}
                  onChange={handleInputChange}
                  className="w-full bg-black/60 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green transition-colors"
                >
                  <option>Security Audit</option>
                  <option>Full Stack Development</option>
                  <option>AI Integration</option>
                  <option>Freelance Project</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Payload</label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-black/60 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green transition-colors"
                  placeholder="Transmit your message..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-neon-green to-neon-darkgreen text-black font-bold py-4 rounded-lg hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all transform hover:-translate-y-1 tracking-wider"
              >
                TRANSMIT DATA
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;