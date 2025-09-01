import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import { usePages } from "./PagesContext";
import { teamMembers } from "../data/content";
import { FaLinkedin } from "react-icons/fa";
const AboutSection = () => {
    const { sectionRefs } = usePages();

    return (
        <section
            ref={sectionRefs.current.about}
            id="about"
            className="py-20 bg-gray-50 dark:bg-slate-950 text-gray-800 dark:text-gray-200"
        >
            <div className="container mx-auto px-4">
                <SectionTitle>About Us</SectionTitle>
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="p-6 md:p-8 bg-white/50 dark:bg-slate-900/50 rounded-xl backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50 shadow-lg">
                        <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">Our Mission & Vision</h3>
                        <p className="text-lg text-gray-700 dark:text-gray-300">
                            Alphaverse Inc. is a cutting-edge IT solutions company providing software services, freelancing expertise, and innovative digital products. Our mission is to empower businesses with the technology they need to thrive in a digital world. We envision a future where technology is a seamless extension of human potential, driving innovation and efficiency.
                        </p>
                    </div>
                    <div className="p-6 md:p-8 bg-white/50 dark:bg-slate-900/50 rounded-xl backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50 shadow-lg">
                        <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">Our Story</h3>
                        <p className="text-lg text-gray-700 dark:text-gray-300">
                            Founded in 2020, Alphaverse Inc. started with a small team of passionate technologists dedicated to solving complex business challenges. We have grown into a leading provider of IT services, trusted by clients across various industries for our commitment to quality, innovation, and client success.
                        </p>
                    </div>
                </motion.div>

                {/* <SectionTitle className="mt-20">Meet Our Team</SectionTitle>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col items-center text-center p-6 bg-white/50 dark:bg-slate-900/50 rounded-xl backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50 shadow-lg"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <img src={member.photo} alt={member.name} className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-200 dark:border-blue-700" />
                            <h4 className="text-xl font-bold text-gray-800 dark:text-gray-200">{member.name}</h4>
                            <p className="text-blue-600 dark:text-blue-400 mb-2">{member.role}</p>
                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                                <FaLinkedin className="text-xl" />
                            </a>
                        </motion.div>
                    ))}
                </div> */}
            </div>
        </section>
    );
};

export default AboutSection;