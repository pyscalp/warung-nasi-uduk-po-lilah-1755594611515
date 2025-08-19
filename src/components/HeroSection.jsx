import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function HeroSection({ title, subtitle, description, ctaText, ctaLink, imageUrl }) {
  return (
    <section
      className="relative bg-cover bg-center h-[500px] md:h-[600px] flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          {title}
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-3xl font-semibold mb-6 text-accent"
        >
          {subtitle}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-8"
        >
          {description}
        </motion.p>
        {ctaText && ctaLink && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              to={ctaLink}
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
            >
              {ctaText}
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default HeroSection