// src/pages/ContactPage.jsx
import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    toast.success('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
    reset()
  }

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center text-primary mb-12"
        >
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h2 className="text-3xl font-semibold text-secondary mb-6">Informasi Kontak</h2>
            <ul className="space-y-6 text-lg text-gray-700">
              <li className="flex items-start gap-4">
                <MapPin size={28} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary">Alamat Kami</h3>
                  <p>Jl. Kenangan Indah No. 123, Kebayoran Lama, Jakarta Selatan, 12345</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone size={28} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary">Telepon</h3>
                  <p>(021) 123-4567</p>
                  <p>(0812) 3456-7890</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail size={28} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary">Email</h3>
                  <p>info@polilah.com</p>
                  <p>pesanan@polilah.com</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock size={28} className="text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary">Jam Operasional</h3>
                  <p>Setiap Hari: 08:00 - 21:00 WIB</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h2 className="text-3xl font-semibold text-secondary mb-6">Kirim Pesan kepada Kami</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Nama lengkap wajib diisi' })}
                  className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.name ? 'border-red-500' : ''}`}
                  placeholder="Nama Anda"
                />
                {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Alamat email tidak valid'
                    }
                  })}
                  className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="email@contoh.com"
                />
                {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  {...register('subject', { required: 'Subjek wajib diisi' })}
                  className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.subject ? 'border-red-500' : ''}`}
                  placeholder="Subjek pesan Anda"
                />
                {errors.subject && <p className="text-red-500 text-xs italic mt-1">{errors.subject.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">Pesan</label>
                <textarea
                  id="message"
                  rows="5"
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.message ? 'border-red-500' : ''}`}
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs italic mt-1">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline transition-colors duration-300"
              >
                Kirim Pesan
              </button>
            </form>
          </motion.div>
        </div>

        {/* Google Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 bg-white p-6 rounded-lg shadow-lg"
        >
          <h2 className="text-3xl font-semibold text-secondary mb-6 text-center">Lokasi Kami</h2>
          <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-gray-500">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0125000000004!2d106.78200000000001!3d-6.258000000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTUnMjguOCJTIDEwNsKwNDYnNTUuMiJF!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Warung Nasi Uduk Po Lilah"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ContactPage