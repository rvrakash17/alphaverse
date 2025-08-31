const Button = ({ children, className = "", onClick, primary = true, type = "button" }) => (
  <button
    type={type}
    className={`px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-md ${
      primary 
        ? "bg-blue-600 text-white hover:bg-blue-700" 
        : "bg-white/50 text-blue-600 border border-blue-600 hover:bg-white/70"
    } ${className}`}
    onClick={onClick}
  >
    {children}
  </button>
);
export default Button;