import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import { PagesProvider } from './components/PagesContext';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProductsSection from './components/ProductsSection';
import PortfolioSection from './components/PortfolioSection';
import CareersSection from './components/CareersSection';
import BlogSection from './components/BlogSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Newsletter from './components/Newsletter';

const App = () => {
  const ThemeContext = createContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  // Handle dark/light mode
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <PagesProvider>
          <div className="font-sans antialiased text-gray-800 dark:text-gray-200 bg-white dark:bg-slate-900 transition-colors duration-300">
            <Navbar isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} toggleTheme={toggleTheme} theme={theme} />
            <main className="pt-14">
              <HomeSection />
              <AboutSection />
              <ServicesSection />
              <ProductsSection />
              <PortfolioSection />
              <CareersSection />
              <BlogSection />
              <TestimonialsSection />
              <ContactSection />
              <Newsletter />
            </main>
            <Footer />
          </div>
        </PagesProvider>
      </ThemeContext.Provider>
    </>
  )
}

export default App;
