import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Contact from '../components/Contact';
import FAQSection from '../components/FAQSection';  // New import

const Home: React.FC = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    const anchors = document.querySelectorAll('a[href^="#"]');
    const handlers: (() => void)[] = [];  // Array to store handlers for cleanup

    anchors.forEach((anchor) => {
      const href = anchor.getAttribute('href');
      const handleClick = (e: Event) => {
        e.preventDefault();
        const target = document.querySelector(href!);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      };
      anchor.addEventListener('click', handleClick);
      handlers.push(() => anchor.removeEventListener('click', handleClick));  // Store for cleanup
    });

    // Cleanup all handlers on unmount
    return () => {
      handlers.forEach(cleanup => cleanup());
    };
  }, []);

  return (
    <motion.main initial="hidden" animate="visible">
      <Hero />  {/* No prop needed now */}
      <Services />
      <About />
      <FAQSection />  {/* New: Open FAQ section */}
      <Contact />
    </motion.main>
  );
};

export default Home;