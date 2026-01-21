import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-b from-gray-50 to-white pt-20 px-4 border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-sm text-gray-600">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
              Bark Apps
            </span>
          </h3>
          <p className="leading-relaxed text-gray-600">
            Your partner in modern development. Empowering non-tech companies
            with cutting-edge, scalable solutions.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">Links</h4>
          <ul className="space-y-3">
            {[
              ['Services', '#services'],
              ['About', '#about'],
              ['FAQ', '#faq'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  className="hover:bg-gradient-to-r hover:from-blue-500 hover:to-rose-500 hover:bg-clip-text hover:text-transparent transition"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">Services</h4>
          <ul className="space-y-3">
            {[
              'Web & App Development',
              'ML & API Solutions',
              'Cloud Migration',
            ].map((service) => (
              <li key={service}>
                <a
                  href="#services"
                  className="hover:bg-gradient-to-r hover:from-blue-500 hover:to-rose-500 hover:bg-clip-text hover:text-transparent transition"
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">Connect</h4>
          <div className="flex gap-4">
            {[
              { icon: Twitter, label: 'Twitter' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Github, label: 'GitHub' },
            ].map(({ icon: Icon, label }) => (
              <motion.a
                key={label}
                href="#"
                whileHover={{ scale: 1.15 }}
                className="p-3 rounded-xl bg-white shadow-md hover:shadow-lg transition"
              >
                <Icon className="w-5 h-5 text-gray-500 hover:text-rose-500 transition-colors" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center mt-16 pt-8 border-t border-gray-200 text-xs text-gray-500">
        © 2026{' '}
        <span className="font-semibold bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
          Bark Apps
        </span>
        . All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
