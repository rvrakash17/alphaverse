import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { usePages } from "./PagesContext";
import { testimonials } from "../data/content";
const TestimonialsSection = () => {
    const { sectionRefs } = usePages();

    return (
        <section
            ref={sectionRefs.current.testimonials}
            id="testimonials"
            className="py-20 bg-gray-50 dark:bg-slate-950 text-gray-800 dark:text-gray-200"
        >
            <div className="container mx-auto px-4">
                <SectionTitle>What Our Clients Say</SectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            className="p-8 rounded-xl shadow-lg bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <p className="text-lg italic text-gray-600 dark:text-gray-400 mb-4">"{testimonial.quote}"</p>
                            <div className="font-bold text-blue-600 dark:text-blue-400">{testimonial.name}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{testimonial.title}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default TestimonialsSection;   
