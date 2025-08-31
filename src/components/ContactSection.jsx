import { motion } from "framer-motion";
import { usePages } from "./PagesContext";
import { useState } from "react";
import SectionTitle from "./SectionTitle";
import Button from "./Button";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
const ContactSection = () => {
  const { sectionRefs } = usePages();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [messageStatus, setMessageStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessageStatus('Sending message...');
    // Placeholder for form submission logic
    setTimeout(() => {
      setMessageStatus('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <section
      ref={sectionRefs.current.contact}
      id="contact"
      className="py-20 bg-gray-50 dark:bg-slate-950 text-gray-800 dark:text-gray-200"
    >
      <div className="container mx-auto px-4">
        <SectionTitle>Contact Us</SectionTitle>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            className="p-8 rounded-xl shadow-lg bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Fill out the form below and we will get back to you as soon as possible.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-100/50 dark:bg-slate-800/50 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-100/50 dark:bg-slate-800/50 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-100/50 dark:bg-slate-800/50 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-3 rounded-lg bg-gray-100/50 dark:bg-slate-800/50 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
              <Button type="submit">Send Message</Button>
              {messageStatus && <p className="mt-4 text-sm font-semibold text-center">{messageStatus}</p>}
            </form>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-2">Our Office</h3>
              <p className="flex items-center text-gray-600 dark:text-gray-400">
                <span className="inline-block text-blue-600 dark:text-blue-400 mr-2"> <FaMapMarkerAlt /></span>
                Bangalore, India
              </p>
              <div className="mt-4 rounded-xl overflow-hidden shadow-lg w-full h-64">
                <iframe
                  title="Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15551.467471881768!2d77.59560375!3d12.9739931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167e7c858203%3A0x6e26715b746d5c61!2sBangalore%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sus!4v1625064567890!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
            <div className="p-6 rounded-xl shadow-lg bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50">
              <h3 className="text-2xl font-bold mb-4">Contact Details</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-blue-600 dark:text-blue-400 text-xl"><FaEnvelope /></span>
                  <span>info@alphaverse.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-blue-600 dark:text-blue-400 text-xl"><FaPhoneAlt /></span>
                  <span>+91-9876543210</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-blue-600 dark:text-blue-400 text-xl"><FaMapMarkerAlt /></span>
                  <span>Bangalore, India</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;