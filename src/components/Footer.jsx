import { FaFacebook, FaLinkedin, FaTwitter } from 'react-icons/fa';
import SocialIcon from './SocialIcon';
const Footer = () => (
  <footer className="bg-gray-100 dark:bg-slate-800 py-12 text-gray-600 dark:text-gray-400">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h4 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-200">Alphaverse Inc.</h4>
        <p className="text-sm">Innovating the Future of Technology.</p>
        <div className="mt-4 flex">
          <SocialIcon icon={<FaLinkedin />} link="#" />
          <SocialIcon icon={<FaTwitter />} link="#" />
          <SocialIcon icon={<FaFacebook />} link="#" />
        </div>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-200">Quick Links</h4>
        <ul className="text-sm space-y-2">
          <li><a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">About Us</a></li>
          <li><a href="#services" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Services</a></li>
          <li><a href="#products" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Products</a></li>
          <li><a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-200">Contact Us</h4>
        <p className="text-sm">Email: <a href="mailto:info@alphaverse.com" className="hover:text-blue-600 dark:hover:text-blue-400">info@alphaverse.com</a></p>
        <p className="text-sm">Phone: +91-9876543210</p>
        <p className="text-sm">Address: Bangalore, India</p>
      </div>
    </div>
    <div className="text-center text-sm mt-8 border-t border-gray-200 dark:border-gray-700 pt-8">
      &copy; 2024 Alphaverse Inc. All rights reserved.
    </div>
  </footer>
);
export default Footer;