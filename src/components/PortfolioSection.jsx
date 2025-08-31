import { AnimatePresence } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import { usePages } from "./PagesContext";
import { useState } from "react";
import { portfolioProjects } from "../data/content";

const PortfolioSection = () => {
  const { sectionRefs } = usePages();
  const [filter, setFilter] = useState('all');
  const categories = ['all', ...new Set(portfolioProjects.map(p => p.category))];

    const filteredProjects = filter === 'all'
      ? portfolioProjects
      : portfolioProjects.filter(p => p.category === filter);

    return (
      <section 
        ref={sectionRefs.current.portfolio}
        id="portfolio" 
        className="py-20 bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-200"
      >
        <div className="container mx-auto px-4">
          <SectionTitle>Our Portfolio & Case Studies</SectionTitle>
          <div className="flex flex-wrap justify-center mb-12 space-x-2 md:space-x-4">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)} 
                className={`py-2 px-4 rounded-full font-semibold text-sm transition-all duration-300 ${
                  filter === cat 
                    ? "bg-blue-600 text-white" 
                    : "bg-gray-200/50 dark:bg-slate-800/50 text-gray-600 dark:text-gray-300 hover:bg-blue-200/50 dark:hover:bg-slate-700/50"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.name}
                  className="p-6 rounded-xl shadow-lg bg-gray-50/50 dark:bg-slate-800/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-700/50 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5 }}
                >
                  <img src={project.image} alt={project.name} className="rounded-lg mb-4 w-full h-48 object-cover" />
                  <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">{project.category}</p>
                  <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    );
  };

  export default PortfolioSection;