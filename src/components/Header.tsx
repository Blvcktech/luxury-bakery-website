'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiShoppingBag, FiSun, FiMoon } from 'react-icons/fi'
import Link from 'next/link'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'Menu', href: '#menu' },
  { name: 'About', href: '#about' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
    >
      <div className={`max-w-6xl mx-auto px-8 transition-all duration-300 ${
        scrolled
          ? 'mt-4'
          : 'mt-6'
      }`}>
        <div className={`transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-xl py-3 px-8 rounded-2xl border border-brown-100/20 floating-header-scrolled'
            : 'bg-white/90 backdrop-blur-sm shadow-lg py-4 px-8 rounded-2xl border border-brown-100/30 floating-header'
        }`}>
        <div className="flex md:grid md:grid-cols-3 items-center justify-between md:justify-center w-full gap-2 lg:gap-4">
          {/* Logo - Left Column */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 justify-start"
          >
            <Link href="#home" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brown-600 rounded-full flex items-center justify-center">
                <span className="text-white font-script text-lg">E</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-serif font-bold text-brown-800">
                  Estienne
                </h1>
                <p className="text-xs text-brown-600 -mt-1">Bakery</p>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation - Center Column */}
          <nav className="hidden md:flex items-center justify-center space-x-1">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <Link
                  href={item.href}
                  className="text-brown-700 hover:text-brown-900 font-medium transition-colors duration-200 relative group whitespace-nowrap px-4 py-2 rounded-lg hover:bg-brown-50"
                  onClick={() => {
                    const element = document.querySelector(item.href)
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brown-600 transition-all duration-200 group-hover:w-full"></span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Action Buttons - Right Column */}
          <div className="flex items-center justify-end space-x-2 lg:space-x-3">
            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className="p-2 text-brown-600 hover:text-brown-800 transition-colors"
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </motion.button>

            {/* Order Button */}
            <motion.a
              href="https://wa.me/15551234567?text=Hello%20Estienne%20Bakery!%20I%20would%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex items-center space-x-2 btn-primary"
            >
              <FiShoppingBag size={18} />
              <span>Order Now</span>
            </motion.a>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-brown-600 hover:text-brown-800 transition-colors ml-auto"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>
    </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <div className="max-w-6xl mx-auto px-8 mt-2">
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white/95 backdrop-blur-md rounded-2xl border border-brown-100/20 shadow-xl overflow-hidden floating-header-scrolled"
            >
            <div className="px-6 py-6 space-y-4">
              {navigation.map((item) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    className="block text-brown-700 hover:text-brown-900 font-medium py-2 transition-colors"
                    onClick={() => {
                      setIsOpen(false)
                      const element = document.querySelector(item.href)
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href="https://wa.me/15551234567?text=Hello%20Estienne%20Bakery!%20I%20would%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="flex items-center space-x-2 btn-primary w-full justify-center"
              >
                <FiShoppingBag size={18} />
                <span>Order Now</span>
              </motion.a>
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}