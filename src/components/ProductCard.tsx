'use client'

import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiStar } from 'react-icons/fi'
import Image from 'next/image'
import bakeryData from '@/data/bakery.json'

interface Product {
  id: number
  name: string
  price: string
  description: string
  image: string
  category: string
}

interface ProductCardProps {
  product: Product
  index: number
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const whatsappMessage = encodeURIComponent(
    `Hello ${bakeryData.name}! I would like to order a ${product.name} (${product.price}). Is it available?`
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: 'easeOut'
      }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -10 }}
      className="product-card group bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <div className="aspect-square relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-brown-600 text-white px-3 py-1 rounded-full text-xs font-medium">
              {product.category}
            </span>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
            <FiStar className="text-yellow-500 fill-yellow-500" size={14} />
            <span className="text-sm font-medium">4.9</span>
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-brown-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-serif font-semibold text-brown-800 leading-tight">
            {product.name}
          </h3>
          <span className="text-2xl font-bold text-brown-600 ml-2">
            {product.price}
          </span>
        </div>

        <p className="text-brown-600 text-sm leading-relaxed mb-6 h-12 overflow-hidden">
          {product.description}
        </p>

        {/* Action Button */}
        <motion.a
          href={`https://wa.me/${bakeryData.contact.whatsapp}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center space-x-2 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg"
        >
          <FaWhatsapp size={18} />
          <span>Order via WhatsApp</span>
        </motion.a>
      </div>

      {/* Bottom Accent */}
      <div className="h-1 bg-gradient-to-r from-brown-400 via-brown-500 to-brown-600"></div>
    </motion.div>
  )
}