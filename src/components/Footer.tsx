'use client'

import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiInstagram, FiFacebook, FiTwitter, FiClock } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import bakeryData from '@/data/bakery.json'

const socialIcons = {
  instagram: FiInstagram,
  facebook: FiFacebook,
  twitter: FiTwitter,
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brown-900 text-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-cream-400 rounded-full flex items-center justify-center">
                <span className="text-brown-900 font-script text-xl">E</span>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold">{bakeryData.name}</h3>
                <p className="text-cream-300 text-sm">{bakeryData.tagline}</p>
              </div>
            </div>
            <p className="text-cream-200 text-sm leading-relaxed mb-6">
              {bakeryData.description.substring(0, 150)}...
            </p>
            
            {/* Call to Action */}
            <motion.a
              href={`https://wa.me/${bakeryData.contact.whatsapp}?text=Hello%20Estienne%20Bakery!%20I%20would%20like%20to%20place%20an%20order.`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 shadow-lg"
            >
              <FaWhatsapp size={20} />
              <span>Order via WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-semibold mb-6 text-cream-100">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FiMapPin className="text-cream-400 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-cream-200 text-sm leading-relaxed">
                    {bakeryData.contact.address}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FiPhone className="text-cream-400 flex-shrink-0" size={18} />
                <a
                  href={`tel:${bakeryData.contact.phone}`}
                  className="text-cream-200 hover:text-cream-100 transition-colors text-sm"
                >
                  {bakeryData.contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail className="text-cream-400 flex-shrink-0" size={18} />
                <a
                  href={`mailto:${bakeryData.contact.email}`}
                  className="text-cream-200 hover:text-cream-100 transition-colors text-sm"
                >
                  {bakeryData.contact.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-semibold mb-6 text-cream-100 flex items-center">
              <FiClock className="mr-2" size={18} />
              Opening Hours
            </h4>
            <div className="space-y-2">
              {Object.entries(bakeryData.hours).map(([day, hours]) => (
                <div key={day} className="flex justify-between text-sm">
                  <span className="text-cream-300 capitalize">{day}:</span>
                  <span className="text-cream-200">{hours}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-semibold mb-6 text-cream-100">Follow Us</h4>
            <div className="flex space-x-4">
              {Object.entries(bakeryData.social).map(([platform, url]) => {
                const Icon = socialIcons[platform as keyof typeof socialIcons]
                return (
                  <motion.a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-cream-700 hover:bg-cream-600 rounded-full flex items-center justify-center text-brown-900 transition-all duration-300"
                  >
                    <Icon size={18} />
                  </motion.a>
                )
              })}
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-8">
              <h5 className="text-sm font-medium mb-3 text-cream-200">Stay Updated</h5>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm bg-cream-100 text-brown-900 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-cream-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-cream-400 hover:bg-cream-300 text-brown-900 text-sm font-medium rounded-r-lg transition-colors duration-300"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-cream-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-cream-300 text-sm">
            © {currentYear} {bakeryData.name}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-cream-300 hover:text-cream-100 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-cream-300 hover:text-cream-100 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}