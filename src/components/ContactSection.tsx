'use client'

import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiClock, FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import bakeryData from '@/data/bakery.json'

const socialIcons = {
  instagram: FiInstagram,
  facebook: FiFacebook,
  twitter: FiTwitter,
}

export default function ContactSection() {
  const whatsappMessage = encodeURIComponent(
    `Hello ${bakeryData.name}! I found your website and would like to get in touch. Could you please help me with information about your services?`
  )

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-brown-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brown-800 mb-6">
            Get in Touch
          </h2>
          <p className="text-lg text-brown-600 max-w-3xl mx-auto leading-relaxed">
            We'd love to hear from you! Whether you have questions about our products, 
            want to place a custom order, or just want to say hello, we're here to help.
          </p>
          
          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-brown-400 via-brown-500 to-brown-600 mx-auto mt-8 rounded-full"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-serif font-semibold text-brown-800 mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {/* Address */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-brown-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown-800 mb-1">Address</h4>
                    <p className="text-brown-600 leading-relaxed">
                      {bakeryData.contact.address}
                    </p>
                    <motion.a
                      href={`https://maps.google.com?q=${encodeURIComponent(bakeryData.contact.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="inline-block mt-2 text-brown-500 hover:text-brown-700 text-sm font-medium transition-colors"
                    >
                      Get Directions →
                    </motion.a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-brown-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FiPhone className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown-800 mb-1">Phone</h4>
                    <a
                      href={`tel:${bakeryData.contact.phone}`}
                      className="text-brown-600 hover:text-brown-800 transition-colors"
                    >
                      {bakeryData.contact.phone}
                    </a>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-brown-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FiMail className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown-800 mb-1">Email</h4>
                    <a
                      href={`mailto:${bakeryData.contact.email}`}
                      className="text-brown-600 hover:text-brown-800 transition-colors"
                    >
                      {bakeryData.contact.email}
                    </a>
                  </div>
                </motion.div>

                {/* WhatsApp */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaWhatsapp className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown-800 mb-1">WhatsApp</h4>
                    <p className="text-brown-600 mb-2">
                      Quick orders and inquiries
                    </p>
                    <motion.a
                      href={`https://wa.me/${bakeryData.contact.whatsapp}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
                    >
                      <FaWhatsapp size={16} />
                      <span>Chat with Us</span>
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-serif font-semibold text-brown-800 mb-6 flex items-center">
                <FiClock className="mr-3" size={24} />
                Opening Hours
              </h3>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="space-y-3">
                  {Object.entries(bakeryData.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center py-2 border-b border-brown-100 last:border-b-0">
                      <span className="font-medium text-brown-800 capitalize">
                        {day}
                      </span>
                      <span className="text-brown-600">
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-serif font-semibold text-brown-800 mb-6">
                Follow Us
              </h3>
              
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
                      className="w-12 h-12 bg-brown-600 hover:bg-brown-700 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-lg"
                    >
                      <Icon size={20} />
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <h3 className="text-2xl font-serif font-semibold text-brown-800 mb-6">
              Find Us
            </h3>
            
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <div className="aspect-video bg-brown-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387191.0361666496!2d-74.30932777004956!3d40.69753995462729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1703123456789!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Estienne Bakery Location"
                />
              </div>
              
              {/* Map Overlay Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4">
                <h4 className="font-semibold text-brown-800 mb-1">
                  {bakeryData.name}
                </h4>
                <p className="text-brown-600 text-sm">
                  {bakeryData.contact.address}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-green-600 text-sm font-medium flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Open Now
                  </span>
                  <motion.a
                    href={`https://maps.google.com?q=${encodeURIComponent(bakeryData.contact.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="text-brown-600 hover:text-brown-800 text-sm font-medium transition-colors"
                  >
                    Get Directions →
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-brown-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Ready to Order?
            </h3>
            <p className="text-brown-100 mb-6 max-w-2xl mx-auto">
              Don't wait! Our fresh pastries and breads are made daily in limited quantities. 
              Place your order now via WhatsApp for the best selection.
            </p>
            <motion.a
              href={`https://wa.me/${bakeryData.contact.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-xl"
            >
              <FaWhatsapp size={24} />
              <span>Order Now on WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}