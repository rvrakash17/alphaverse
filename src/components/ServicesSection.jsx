import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { usePages } from "./PagesContext";
import Button from "./Button";
import { services } from "../data/content";
const ServicesSection = () => {
  const { sectionRefs } = usePages();

  return (
    <section
      ref={sectionRefs.current.services}
      id="services" 
      className="py-20 bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-200"
    >
      <div className="container mx-auto px-4">
        <SectionTitle>Our Services</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="p-8 rounded-xl shadow-lg bg-gray-50/50 dark:bg-slate-800/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-700/50 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl text-blue-600 dark:text-blue-400 mb-4">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle>Freelancing & Outsourcing</SectionTitle>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Hire us on-demand as your trusted freelance partners. We provide expert teams and individuals for projects in various sectors, including E-Commerce, Healthcare, Education, and Finance.
          </p>
          <div className="mt-8">
            <Button>Hire Us on Demand</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;