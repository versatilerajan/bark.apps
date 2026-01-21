import { motion } from 'framer-motion';

const TrustedLogos: React.FC = () => {
  const logos = ['Nike', 'Marvel', 'Lyft', 'VW'];  // Placeholders; replace with img src

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      className="mt-16"
    >
      <p className="text-gray-500 mb-6">Trusted by Government Institutions and Startups</p>
      <div className="flex justify-center space-x-12 flex-wrap gap-8">
        {logos.map((logo, index) => (
          <motion.div 
            key={logo} 
            whileHover={{ scale: 1.1 }} 
            transition={{ delay: index * 0.1 }}
            className="text-3xl opacity-60 hover:opacity-100 transition-opacity"  // Use <img> for real logos
          >
            {logo}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TrustedLogos;