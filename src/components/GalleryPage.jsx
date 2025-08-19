// src/pages/GalleryPage.jsx
import React from 'react'
import { motion } from 'framer-motion'

function GalleryPage() {
  const galleryImages = [
    { id: 1, src: '/images/gallery-dish1.svg', alt: 'Nasi Uduk Komplit' },
    { id: 2, src: '/images/gallery-interior1.svg', alt: 'Interior Warung' },
    { id: 3, src: '/images/gallery-customer1.svg', alt: 'Pelanggan Senang' },
    { id: 4, src: '/images/gallery-dish2.svg', alt: 'Aneka Lauk' },
    { id: 5, src: '/images/gallery-interior2.svg', alt: 'Suasana Warung' },
    { id: 6, src: '/images/gallery-customer2.svg', alt: 'Keluarga Makan' },
    { id: 7, src: '/images/gallery-dish3.svg', alt: 'Nasi Uduk Ayam' },
    { id: 8, src: '/images/gallery-exterior.svg', alt: 'Eksterior Warung' },
  ]

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center text-primary mb-12"
        >
          Galeri Warung Nasi Uduk Po Lilah
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto"
        >
          Intip suasana hangat warung kami dan hidangan-hidangan lezat yang siap memanjakan lidah Anda. Setiap foto menceritakan kisah rasa dan kebersamaan di Warung Nasi Uduk Po Lilah.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-lg shadow-lg group"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-semibold text-center px-4">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GalleryPage