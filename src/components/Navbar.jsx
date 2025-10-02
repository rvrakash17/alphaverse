import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePages } from "./PagesContext";
import { FaBars, FaCube, FaMoon, FaSun, FaTimes, } from 'react-icons/fa';
import logo from "../assets/icons/logo-horizontal-transparent.png";

const Navbar = ({ isMobileMenuOpen, setIsMobileMenuOpen, toggleTheme, theme }) => {
    const { pages, currentPage } = usePages();


    return (
        <nav className="fixed w-full z-50 top-0 left-0 bg-white/30 dark:bg-slate-900/30 backdrop-blur-md shadow-md transition-all duration-300">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <a
                    href="#home"
                    className="flex items-center space-x-2 text-gray-900 dark:text-gray-100 font-bold text-xl md:text-2xl transition-colors duration-300"
                >
                    <img
                        src={logo}
                        alt="Alphaverse Logo"
                        className="h-10 md:h-12 w-auto object-contain"
                    />
                </a>
                <div className="hidden xl:flex space-x-8 items-center">
                    {pages.map(page => (
                        <a
                            key={page}
                            href={`#${page}`}
                            className={`font-medium transition-colors duration-300 ${currentPage === page ? "text-blue-600 dark:text-blue-400" : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                                }`}
                        >
                            {page.charAt(0).toUpperCase() + page.slice(1)}
                        </a>
                    ))}
                    <button onClick={toggleTheme} className="text-gray-700 dark:text-gray-300 text-xl hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                        {theme === 'light' ? <FaMoon /> : <FaSun />}
                    </button>
                </div>
                <div className="xl:hidden flex items-center">
                    <button onClick={toggleTheme} className="text-gray-700 dark:text-gray-300 text-xl mr-4 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                        {theme === 'light' ? <FaMoon /> : <FaSun />}
                    </button>
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-700 dark:text-gray-300 text-2xl hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="xl:hidden overflow-hidden bg-white/30 dark:bg-slate-900/30 backdrop-blur-md border-t border-gray-200 dark:border-gray-700"
                    >
                        <div className="flex flex-col items-center py-4">
                            {pages.map(page => (
                                <a
                                    key={page}
                                    href={`#${page}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-full text-center py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors duration-200"
                                >
                                    {page.charAt(0).toUpperCase() + page.slice(1)}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
export default Navbar;