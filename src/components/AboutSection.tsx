'use client'

import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiAward, FiHeart } from 'react-icons/fi'
import Image from 'next/image'
import bakeryData from '@/data/bakery.json'

const features = [
  {
    icon: FiAward,
    title: 'Award Winning',
    description: 'Recognized for excellence in artisan baking and pastry arts'
  },
  {
    icon: FiHeart,
    title: 'Made with Love',
    description: 'Every item crafted with passion and attention to detail'
  },
  {
    icon: FiClock,
    title: 'Fresh Daily',
    description: 'Baked fresh every morning using traditional techniques'
  }
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold text-brown-800 mb-6"
            >
              Our Story
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6 text-brown-600 leading-relaxed"
            >
              <p className="text-lg">
                {bakeryData.story}
              </p>
              
              <p>
                {bakeryData.description}
              </p>
              
              <p>
                Our commitment to quality means we source only the finest ingredients, 
                from European butter to Madagascar vanilla. Every croissant is laminated 
                by hand, every cake is decorated with care, and every loaf of bread 
                follows time-honored recipes passed down through generations.
              </p>
            </motion.div>

            {/* Location & Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8 space-y-4"
            >
              <div className="flex items-start space-x-3">
                <FiMapPin className="text-brown-500 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-brown-800 mb-1">Location</h4>
                  <p className="text-brown-600">{bakeryData.contact.address}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <FiClock className="text-brown-500 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-brown-800 mb-1">Hours</h4>
                  <div className="text-brown-600 text-sm space-y-1">
                    <p>Monday - Thursday: {bakeryData.hours.monday}</p>
                    <p>Friday - Saturday: {bakeryData.hours.friday}</p>
                    <p>Sunday: {bakeryData.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Main Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="col-span-2 relative h-64 rounded-2xl overflow-hidden shadow-xl"
              >
                <Image
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Bakery interior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900/30 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="font-semibold">Our Artisan Kitchen</h4>
                  <p className="text-sm opacity-90">Where magic happens daily</p>
                </div>
              </motion.div>

              {/* Secondary Images */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="relative h-32 rounded-xl overflow-hidden shadow-lg"
              >
                <Image
                  src="https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                  alt="Fresh pastries"
                  fill
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="relative h-32 rounded-xl overflow-hidden shadow-lg"
              >
                <Image
                  src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                  alt="Artisan bread"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, type: 'spring' }}
              viewport={{ once: true }}
              className="absolute -top-4 -right-4 bg-brown-600 text-white rounded-full p-4 shadow-xl"
            >
              <div className="text-center">
                <div className="text-2xl font-bold">35+</div>
                <div className="text-xs">Years of<br />Excellence</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-serif font-bold text-brown-800 text-center mb-12">
            What Makes Us Special
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="text-center p-6 bg-cream-50 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5, type: 'spring' }}
                  viewport={{ once: true }}
                  className="w-16 h-16 bg-brown-600 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <feature.icon className="text-white" size={24} />
                </motion.div>
                
                <h4 className="text-xl font-serif font-semibold text-brown-800 mb-3">
                  {feature.title}
                </h4>
                
                <p className="text-brown-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-brown-600 to-brown-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Visit Our Bakery Today
            </h3>
            <p className="text-brown-100 mb-6 max-w-2xl mx-auto">
              Experience the aroma of fresh-baked goods and the warmth of our welcoming atmosphere. 
              Come see why we've been the neighborhood's favorite bakery for over three decades.
            </p>
            <motion.a
              href={`https://maps.google.com?q=${encodeURIComponent(bakeryData.contact.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-white text-brown-700 hover:bg-cream-100 px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              <FiMapPin size={18} />
              <span>Get Directions</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}