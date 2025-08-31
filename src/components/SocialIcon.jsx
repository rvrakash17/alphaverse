const SocialIcon = ({ icon, link }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" className="text-2xl mx-2 text-gray-400 hover:text-blue-500 transition-colors duration-300">
    {icon}
  </a>
);
export default SocialIcon;