// src/pages/MenuPage.jsx
import React from 'react'
import ProductCard from '../components/ProductCard'
import { motion } from 'framer-motion'

function MenuPage() {
  const nasiUdukItems = [
    {
      id: 1,
      name: 'Nasi Uduk Original',
      description: 'Nasi uduk gurih dengan taburan bawang goreng, kerupuk, dan sambal kacang.',
      price: 15000,
      imageUrl: '/images/nasi-uduk-original.svg',
    },
    {
      id: 2,
      name: 'Nasi Uduk Ayam Goreng',
      description: 'Nasi uduk lengkap dengan ayam goreng bumbu kuning, tahu, tempe, dan sambal.',
      price: 25000,
      imageUrl: '/images/nasi-uduk-ayam.svg',
    },
    {
      id: 3,
      name: 'Nasi Uduk Empal',
      description: 'Nasi uduk dengan empal goreng empuk, serundeng, dan sambal terasi.',
      price: 28000,
      imageUrl: '/images/nasi-uduk-empal.svg',
    },
    {
      id: 4,
      name: 'Nasi Uduk Telur Balado',
      description: 'Nasi uduk dengan telur balado pedas manis, irisan timun, dan kerupuk.',
      price: 20000,
      imageUrl: '/images/nasi-uduk-telur.svg',
    },
  ]

  const sideDishItems = [
    {
      id: 5,
      name: 'Tahu Goreng',
      description: 'Tahu goreng renyah bumbu kuning.',
      price: 3000,
      imageUrl: '/images/tahu-goreng.svg',
    },
    {
      id: 6,
      name: 'Tempe Goreng',
      description: 'Tempe goreng gurih dan empuk.',
      price: 3000,
      imageUrl: '/images/tempe-goreng.svg',
    },
    {
      id: 7,
      name: 'Kerupuk',
      description: 'Aneka kerupuk pelengkap hidangan.',
      price: 2000,
      imageUrl: '/images/kerupuk.svg',
    },
    {
      id: 8,
      name: 'Es Teh Manis',
      description: 'Minuman segar pelepas dahaga.',
      price: 5000,
      imageUrl: '/images/es-teh.svg',
    },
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
          Menu Spesial Po Lilah
        </motion.h1>

        <section className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-semibold text-secondary mb-8 text-center"
          >
            Nasi Uduk Pilihan
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {nasiUdukItems.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                description={item.description}
                price={item.price}
                imageUrl={item.imageUrl}
              />
            ))}
          </div>
        </section>

        <section>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-semibold text-secondary mb-8 text-center"
          >
            Lauk Pauk & Minuman
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sideDishItems.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                description={item.description}
                price={item.price}
                imageUrl={item.imageUrl}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default MenuPage