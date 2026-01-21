import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How does it generate responses?',
    a: 'Our AI uses advanced models to craft accurate, tailored replies based on your query.',
  },
  {
    q: 'Are the premium plugins included? Should I register them?',
    a: 'Yes, all premium plugins are included. Registration is optional for updates.',
  },
  {
    q: 'Track and analyze business reports',
    a: 'Use our dashboard for real-time analytics and custom reports.',
  },
  {
    q: 'Do you release updates? What should I expect?',
    a: 'Monthly updates with new features and bug fixes. Expect seamless migrations.',
  },
  {
    q: 'Do I get all the demos and templates with a single license?',
    a: 'Yes, one license unlocks all demos, templates, and resources.',
  },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-24 px-4 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
              Need Help?
            </span>{' '}
            <span>👨‍💻</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about using{' '}
            <span className="font-semibold bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
              Bark Apps
            </span>
            .
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-5 mb-12">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center p-6 text-left hover:bg-blue-50 transition-colors"
              >
                <span className="font-semibold text-gray-800">
                  {faq.q}
                </span>

                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-rose-500"
                >
                  <ChevronDown className="w-4 h-4 text-white" />
                </motion.span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 pt-1 text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom Help */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center p-6 rounded-2xl bg-white shadow-lg text-sm text-gray-600"
        >
          Still have a question?{' '}
          <a
            href="#"
            className="font-semibold bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent hover:underline"
          >
            Browse documentation
          </a>{' '}
          or{' '}
          <a
            href="#"
            className="font-semibold bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent hover:underline"
          >
            submit a ticket
          </a>
          .
        </motion.div>

      </div>
    </section>
  );
};

export default FAQSection;
