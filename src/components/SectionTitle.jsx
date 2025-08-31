import { motion } from "framer-motion";

const SectionTitle = ({ children, className = "" }) => (
  <motion.h2 
    className={`text-4xl md:text-5xl font-extrabold text-center mb-12 text-gray-800 dark:text-gray-100 ${className}`}
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.5, delay: 0.2 }}
  >
    {children}
  </motion.h2>
)
export default SectionTitle;
