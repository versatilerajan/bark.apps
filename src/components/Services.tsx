import { motion } from 'framer-motion';
import {
  FileText,
  Smartphone,
  Brain,
  Server,
  Cloud,
  Settings,
} from 'lucide-react';

const freeServices = [
  {
    icon: FileText,
    title: 'Content Development',
    desc: 'Engaging and impactful content crafted to enhance your brand’s voice and presence.',
  },
  {
    icon: Smartphone,
    title: 'Web Development',
    desc: 'Responsive and scalable websites tailored to your business goals.',
  },
  {
    icon: Settings,
    title: 'Payment Gateways',
    desc: 'Secure and seamless payment gateway integrations.',
  },
];

const proServices = [
  {
    icon: Cloud,
    title: 'eCommerce Solutions',
    desc: 'Robust online stores with secure transactions and smooth UX.',
  },
  {
    icon: Brain,
    title: 'SEO & Digital Marketing',
    desc: 'Optimized strategies to boost reach, ranking, and conversions.',
  },
  {
    icon: Server,
    title: 'Mobile App Development',
    desc: 'High-performance mobile apps built for scale and reliability.',
  },
];

const Services: React.FC = () => {
  return (
    <section
      id="services"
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
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
              Supercharge
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
              your experience
            </span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Free Services */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Free Features
            </h3>

            <div className="overflow-hidden rounded-2xl shadow-lg">
              {freeServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 flex gap-4 ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  } hover:bg-blue-50 transition-colors`}
                >
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <service.icon className="w-6 h-6 text-blue-600" />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-1">
                      {service.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {service.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Pro Services */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
                Pro Features
              </h3>
              <span className="px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-blue-500 to-rose-500 rounded-full">
                PRO
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl shadow-lg">
              {proServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 flex gap-4 ${
                    index % 2 === 0 ? 'bg-blue-50' : 'bg-white'
                  } hover:bg-rose-50 transition-colors`}
                >
                  <div className="p-3 bg-rose-100 rounded-lg">
                    <service.icon className="w-6 h-6 text-rose-600" />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-1">
                      {service.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {service.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
