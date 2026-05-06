import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400">© 2024 Mahara. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://github.com/Mahara6100" target="_blank" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/mahara-m/" target="_blank" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="mailto:mahara6100@gmail.com" className="text-gray-400 hover:text-white transition-colors">Email</a>
          </div>
          <p className="text-gray-400 text-sm">Made with ❤️ using React</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;