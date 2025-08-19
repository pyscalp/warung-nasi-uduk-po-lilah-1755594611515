// src/pages/AboutPage.jsx
import React from 'react'
import { motion } from 'framer-motion'

function AboutPage() {
  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center text-primary mb-12"
        >
          Tentang Warung Nasi Uduk Po Lilah
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/about-story.svg"
              alt="Kisah Po Lilah"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-lg text-gray-700 leading-relaxed"
          >
            <h2 className="text-3xl font-semibold text-secondary mb-4">Kisah Kami</h2>
            <p className="mb-4">
              Kisah Po Lilah dimulai dari dapur sederhana dengan semangat untuk melestarikan resep nasi uduk tradisional. Berawal dari kecintaan terhadap kuliner nusantara, kami bertekad untuk menyajikan nasi uduk dengan cita rasa otentik yang kaya rempah, seperti yang biasa disajikan di rumah.
            </p>
            <p className="mb-4">
              Setiap butir nasi uduk kami adalah persembahan dari hati, dimasak dengan teliti menggunakan bahan-bahan pilihan dan resep turun-temurun yang telah diwariskan dari generasi ke generasi. Kami percaya bahwa makanan adalah jembatan menuju kebahagiaan, dan kami ingin berbagi kebahagiaan itu dengan Anda.
            </p>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-lg text-gray-700 leading-relaxed order-2 md:order-1"
          >
            <h2 className="text-3xl font-semibold text-secondary mb-4">Visi & Misi Kami</h2>
            <p className="mb-4">
              <strong>Visi:</strong> Menjadi warung nasi uduk pilihan utama yang dikenal akan kelezatan otentik dan kualitas terbaik di setiap hidangan.
            </p>
            <p className="mb-4">
              <strong>Misi:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Menyajikan nasi uduk dengan resep tradisional dan bahan-bahan segar pilihan.</li>
              <li>Memberikan pengalaman kuliner yang memuaskan dan tak terlupakan bagi setiap pelanggan.</li>
              <li>Menjaga kebersihan dan kualitas higienis dalam setiap proses penyajian.</li>
              <li>Membangun hubungan baik dengan pelanggan melalui pelayanan yang ramah dan profesional.</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <img
              src="/images/about-vision.svg"
              alt="Visi Misi"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage