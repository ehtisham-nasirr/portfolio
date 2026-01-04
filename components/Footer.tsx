import React from 'react';
import { Terminal } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/40 backdrop-blur-md py-8 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <Terminal className="h-6 w-6 text-gray-600" />
          <span className="text-gray-500 font-display font-bold">EHTI<span className="text-gray-700">SHAM</span></span>
        </div>
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} Ehtisham Nasir. Built with React, Tailwind & Gemini.
        </p>
      </div>
    </footer>
  );
};

export default Footer;