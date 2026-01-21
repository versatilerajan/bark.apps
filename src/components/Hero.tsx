import { motion } from 'framer-motion';
import TrustedLogos from './TrustedLogos';  // Import if using

// No props needed anymore
const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-white to-rose-50 py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent"
        >
          Architect & Prominence with baRk Apps.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
        >
          Crafting Excellence: Seamlessly, Accurately, Genuinely – Your Partner in Web, App, ML, API, Cloud, and Management Software.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="px-6 py-4 w-full sm:w-80 border border-muted rounded-lg text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <button className="bg-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-rose-500 transition-colors shadow-soft hover:shadow-md">
            Subscribe
          </button>
        </motion.div>
        
        {/* Trusted Logos Section */}
        <TrustedLogos />
      </div>
    </section>
  );
};

export default Hero;