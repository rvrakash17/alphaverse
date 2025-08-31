import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { usePages } from "./PagesContext";
import { products } from "../data/content";
  const ProductsSection = () => {
    const { sectionRefs } = usePages();

    return (
      <section 
        ref={sectionRefs.current.products}
        id="products" 
        className="py-20 bg-gray-50 dark:bg-slate-950 text-gray-800 dark:text-gray-200"
      >
      <div className="container mx-auto px-4">
        <SectionTitle>Our Products</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-xl shadow-lg bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50 overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img src={product.image} alt={product.name} className="rounded-lg mb-4 w-full h-48 object-cover" />
              <h3 className="text-xl font-bold mb-2">{product.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{product.description}</p>
              <a href="#" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline transition-colors duration-300">Learn More &rarr;</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
  export default ProductsSection;