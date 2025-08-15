'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import productsData from '@/data/products.json'

const categories = [
  { id: 'all', name: 'All Products', key: 'all' },
  { id: 'featured', name: 'Featured', key: 'featured' },
  { id: 'pastries', name: 'Pastries', key: 'pastries' },
  { id: 'breads', name: 'Artisan Breads', key: 'breads' },
  { id: 'cakes', name: 'Luxury Cakes', key: 'cakes' },
]

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all')

  // Combine all products for filtering
  const allProducts = [
    ...productsData.featured,
    ...productsData.pastries,
    ...productsData.breads,
    ...productsData.cakes,
  ]

  const getFilteredProducts = () => {
    if (activeCategory === 'all') {
      return allProducts
    }
    return productsData[activeCategory as keyof typeof productsData] || []
  }

  const filteredProducts = getFilteredProducts()

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-cream-50 to-white">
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
            Our Artisan Menu
          </h2>
          <p className="text-lg text-brown-600 max-w-3xl mx-auto leading-relaxed">
            Discover our carefully crafted selection of pastries, breads, and confections. 
            Each item is made fresh daily using traditional techniques and the finest ingredients.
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

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-brown-600 text-white shadow-lg'
                  : 'bg-white text-brown-600 border-2 border-brown-200 hover:border-brown-400 hover:bg-brown-50'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={`${activeCategory}-${product.id}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.4,
                delay: index * 0.05,
                layout: { duration: 0.4 }
              }}
            >
              <ProductCard product={product} index={index} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-brown-600 text-lg">
              No products found in this category.
            </p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-brown-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-semibold text-brown-800 mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-brown-600 mb-6 leading-relaxed">
              We specialize in custom orders and seasonal specialties. 
              Contact us to discuss your specific needs or special occasions.
            </p>
            <motion.a
              href="https://wa.me/15551234567?text=Hello%20Estienne%20Bakery!%20I%20have%20a%20custom%20order%20request."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 btn-primary"
            >
              <span>Contact for Custom Orders</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}