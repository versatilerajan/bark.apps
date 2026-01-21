import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Menu, X, Globe } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navItems = [
    { name: 'Home', to: '/' },
    { name: 'Services', to: '#services' },
    { name: 'About', to: '#about' },
    { name: 'FAQ', to: '#faq' },
    { name: 'Contact', to: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">

        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link
            to="/"
            className="text-2xl font-extrabold bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent"
          >
            Bark Apps
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.to}
              className="relative text-gray-600 font-medium transition group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-rose-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-5">

          {/* Social */}
          <div className="flex gap-3">
            {[Facebook, Twitter].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.15 }}
                className="p-2 rounded-lg bg-white shadow hover:shadow-md transition"
              >
                <Icon className="w-4 h-4 text-gray-500 hover:text-rose-500 transition-colors" />
              </motion.a>
            ))}
          </div>

          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 text-gray-600 font-medium"
            >
              <Globe size={18} />
              <span>EN</span>
              <motion.span
                animate={{ rotate: langOpen ? 180 : 0 }}
                className="text-xs"
              >
                ▼
              </motion.span>
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-3 w-32 bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  {['English', 'Hindi'].map((lang) => (
                    <button
                      key={lang}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 text-left"
                    >
                      {lang}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.to}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-700 font-medium hover:bg-gradient-to-r hover:from-blue-500 hover:to-rose-500 hover:bg-clip-text hover:text-transparent transition"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
