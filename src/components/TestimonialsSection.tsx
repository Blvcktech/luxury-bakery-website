'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa'
import Image from 'next/image'
import testimonialsData from '@/data/testimonials.json'

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        size={16}
        className={i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
      />
    ))
  }

  return (
    <section className="py-20 bg-gradient-to-b from-cream-50 to-brown-50">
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
            What Our Customers Say
          </h2>
          <p className="text-lg text-brown-600 max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our valued customers 
            have to say about their experience with our artisan pastries.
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

        {/* Testimonials Slider */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="testimonial-card rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden"
            >
              {/* Quote Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute top-8 right-8 text-brown-300 opacity-20"
              >
                <FaQuoteLeft size={80} />
              </motion.div>

              <div className="relative z-10">
                {/* Rating */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="flex items-center justify-center mb-6"
                >
                  {renderStars(testimonialsData[currentIndex].rating)}
                </motion.div>

                {/* Testimonial Text */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-xl md:text-2xl font-serif text-brown-800 text-center leading-relaxed mb-8 italic"
                >
                  "{testimonialsData[currentIndex].text}"
                </motion.blockquote>

                {/* Customer Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex items-center justify-center space-x-4"
                >
                  <div className="relative w-16 h-16 rounded-full overflow-hidden shadow-lg">
                    <Image
                      src={testimonialsData[currentIndex].avatar}
                      alt={testimonialsData[currentIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-brown-800 text-lg">
                      {testimonialsData[currentIndex].name}
                    </h4>
                    <p className="text-brown-600 text-sm">Valued Customer</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white hover:bg-brown-50 rounded-full shadow-lg text-brown-600 hover:text-brown-800 transition-all duration-300 z-20"
            aria-label="Previous testimonial"
          >
            <FiChevronLeft size={24} />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white hover:bg-brown-50 rounded-full shadow-lg text-brown-600 hover:text-brown-800 transition-all duration-300 z-20"
            aria-label="Next testimonial"
          >
            <FiChevronRight size={24} />
          </button>
        </div>

        {/* Dots Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center space-x-3 mt-8"
        >
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-brown-600 scale-125'
                  : 'bg-brown-300 hover:bg-brown-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {[
            { number: '500+', label: 'Happy Customers' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '35+', label: 'Years of Excellence' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-white rounded-2xl shadow-lg"
            >
              <div className="text-3xl md:text-4xl font-bold text-brown-600 mb-2">
                {stat.number}
              </div>
              <div className="text-brown-700 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-serif font-semibold text-brown-800 mb-4">
            Join Our Happy Customers
          </h3>
          <p className="text-brown-600 mb-6 max-w-xl mx-auto">
            Experience the quality and taste that has made us a beloved part of the community for over three decades.
          </p>
          <motion.a
            href="https://wa.me/15551234567?text=Hello%20Estienne%20Bakery!%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Order Now & Join Them</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}