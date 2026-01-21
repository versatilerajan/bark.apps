import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-24 px-4 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold text-center mb-20"
        >
          <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text text-transparent">
            Get in Touch
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Card */}
            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg hover:bg-blue-50 transition-colors">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Email</h3>
                <p className="text-gray-600">barkapps@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg hover:bg-rose-50 transition-colors">
              <div className="p-3 bg-rose-100 rounded-xl">
                <Phone className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Phone</h3>
                <p className="text-gray-600">+91-8409568399</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg hover:bg-purple-50 transition-colors">
              <div className="p-3 bg-purple-100 rounded-xl">
                <MapPin className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Location</h3>
                <p className="text-gray-600">Jaipur, Rajasthan, India</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-lg space-y-5"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-500/30"
            />

            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full p-4 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
            />

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-rose-500 shadow-md hover:shadow-lg transition"
            >
              Send Message
            </motion.button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
