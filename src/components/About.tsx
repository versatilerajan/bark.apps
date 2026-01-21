import { motion } from 'framer-motion';
import { Shield, BarChart3, Users, DollarSign, Zap } from 'lucide-react';

const comparisons = [
  { icon: Shield, title: 'Secure Integrations', traditional: false, bark: true },
  { icon: BarChart3, title: 'Analytics Tools', traditional: false, bark: true },
  { icon: Users, title: 'Collaboration', traditional: false, bark: true },
  { icon: DollarSign, title: 'Volume Pricing', traditional: false, bark: true },
  { icon: Zap, title: 'Full API Support', traditional: false, bark: true },
];

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
              23× Faster
            </span>
            <span className="ml-3">🚀</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Make your projects easier, faster, and more scalable by choosing{' '}
            <span className="font-semibold bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
              Bark Apps
            </span>.
          </p>
        </motion.div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-600 text-center mb-8">
              Traditional Development
            </h3>

            <div className="space-y-4">
              {comparisons.map((comp, index) => (
                <motion.div
                  key={comp.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <comp.icon className="w-5 h-5 text-gray-400" />
                  </div>

                  <span className="text-sm text-gray-500 font-medium">
                    {comp.title}
                  </span>

                  <span className="ml-auto w-5 h-5 flex items-center justify-center rounded-full border border-gray-300 text-gray-400">
                    ✕
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bark Apps */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
                Bark Apps
              </span>
            </h3>

            <div className="space-y-4">
              {comparisons.map((comp, index) => (
                <motion.div
                  key={`${comp.title}-bark`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-lg border-l-4 border-rose-500 hover:bg-rose-50 transition-colors"
                >
                  <div className="p-2 bg-rose-100 rounded-lg">
                    <comp.icon className="w-5 h-5 text-rose-600" />
                  </div>

                  <span className="text-sm text-gray-800 font-medium">
                    {comp.title}
                  </span>

                  <span className="ml-auto w-5 h-5 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-rose-500 text-white text-xs">
                    ✓
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
