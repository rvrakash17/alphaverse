import { motion } from "framer-motion";
import Button from "./Button";
import { usePages } from "./PagesContext";
const HomeSection = () => {
    const { sectionRefs } = usePages();
    return (
        <motion.section
            ref={sectionRefs.current.home}
            id="home"
            className="min-h-screen pt-24 pb-12 flex items-center justify-center text-center relative overflow-hidden bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-200"
        >
      <div className="absolute inset-0 z-0 opacity-50">
        <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Abstract technology background" className="w-full h-full object-cover" /> 
      </div>
      <motion.div
        className="relative z-10 p-6 md:p-12 rounded-2xl max-w-4xl mx-auto bg-white/10 dark:bg-slate-900/10 backdrop-blur-lg border border-white/20 dark:border-slate-800/20 shadow-xl"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-blue-800 dark:text-white drop-shadow-lg">
          Alphaverse Inc.
        </h1>
        <p className="mt-4 md:mt-6 text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-100">
          Empowering Businesses with Next-Gen IT Solutions
        </p>
        <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
          We combine expertise with innovation to create powerful, scalable, and secure solutions that drive business growth.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <a href="#contact"><Button>Get Started</Button></a>
          <a href="#services"><Button primary={false}>Explore Services</Button></a>
        </div>
      </motion.div>
    </motion.section>
  );
};
export default HomeSection;