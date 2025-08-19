// src/pages/HomePage.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'

function HomePage() {
  return (
    <div className="bg-gray-50">
      <HeroSection
        title="Warung Nasi Uduk Po Lilah"
        subtitle="Kelezatan Otentik, Resep Turun-Temurun"
        description="Rasakan kelezatan nasi uduk otentik dengan resep turun-temurun yang kaya rasa. Setiap hidangan kami disiapkan dengan cinta dan bahan-bahan segar pilihan untuk pengalaman kuliner yang tak terlupakan."
        ctaText="Lihat Menu Kami"
        ctaLink="/menu"
        imageUrl="/images/hero-home.svg"
      />

      <section className="py-16 px-4 container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-primary mb-12"
        >
          Mengapa Memilih Nasi Uduk Po Lilah?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 rounded-lg shadow-md text-center"
          >
            <img src="/images/icon-fresh.svg" alt="Bahan Segar" className="w-20 h-20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-secondary mb-2">Bahan Segar Pilihan</h3>
            <p className="text-gray-600">Kami hanya menggunakan bahan-bahan terbaik dan segar setiap hari untuk menjamin kualitas rasa.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white p-8 rounded-lg shadow-md text-center"
          >
            <img src="/images/icon-recipe.svg" alt="Resep Otentik" className="w-20 h-20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-secondary mb-2">Resep Otentik Turun-Temurun</h3>
            <p className="text-gray-600">Warisan resep keluarga yang telah teruji waktu, menghadirkan cita rasa nasi uduk yang khas.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white p-8 rounded-lg shadow-md text-center"
          >
            <img src="/images/icon-love.svg" alt="Dibuat dengan Cinta" className="w-20 h-20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-secondary mb-2">Dibuat dengan Cinta</h3>
            <p className="text-gray-600">Setiap hidangan disiapkan dengan sepenuh hati untuk kepuasan pelanggan kami.</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-primary text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Siap Menikmati Kelezatan Po Lilah?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 max-w-3xl mx-auto"
          >
            Kunjungi warung kami atau pesan sekarang untuk merasakan nasi uduk terbaik di kota!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300"
            >
              Hubungi Kami
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage