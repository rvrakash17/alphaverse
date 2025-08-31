import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { usePages } from "./PagesContext";
import { blogPosts } from "../data/content";

const BlogSection = () => {
    const { sectionRefs } = usePages();

    return (
        <section
            ref={sectionRefs.current.blog}
            id="blog"
            className="py-20 bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-200"
        >
            <div className="container mx-auto px-4">
                <SectionTitle>Our Blog & Insights</SectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            key={index}
                            className="p-6 rounded-xl shadow-lg bg-gray-50/50 dark:bg-slate-800/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-700/50 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">{post.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">By {post.author} on {post.date}</p>
                            <p className="text-gray-600 dark:text-gray-400">
                                A short summary of the blog post goes here. It provides a quick overview of the content to entice the reader.
                            </p>
                            <a href="#" className="mt-4 inline-block font-semibold text-blue-600 dark:text-blue-400 hover:underline">Read More &rarr;</a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;