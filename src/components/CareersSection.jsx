import Button from "./Button";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import { usePages } from "./PagesContext";
import { jobListings } from "../data/content";
const CareersSection = () => {
    const { sectionRefs } = usePages();

    return (
        <section
            ref={sectionRefs.current.careers}
            id="careers"
            className="py-20 bg-gray-50 dark:bg-slate-950 text-gray-800 dark:text-gray-200"
        >
            <div className="container mx-auto px-4">
                <SectionTitle>Careers</SectionTitle>
                <div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
                    {jobListings.map((job, index) => (
                        <motion.div
                            key={index}
                            className="p-6 rounded-xl shadow-lg bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50 flex justify-between items-center transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div>
                                <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400">{job.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{job.requirements}</p>
                            </div>
                            <Button className="ml-4 text-sm">Apply Now</Button>
                        </motion.div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <h3 className="text-2xl font-bold mb-4">Internship Opportunities</h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        We are always looking for passionate and talented individuals to join our internship programs. Contact us to learn more.
                    </p>
                </div>
            </div>
        </section>
    );
};
export default CareersSection;