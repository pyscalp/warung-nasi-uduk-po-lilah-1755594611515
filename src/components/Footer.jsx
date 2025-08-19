import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-secondary text-white p-8 mt-auto">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-bold mb-4">Warung Nasi Uduk Po Lilah</h3>
          <p className="text-sm">
            Menyajikan nasi uduk otentik dengan resep turun-temurun. Setiap hidangan kami disiapkan dengan cinta dan bahan-bahan segar pilihan untuk pengalaman kuliner yang tak terlupakan.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-accent transition-colors duration-300">Beranda</a></li>
            <li><a href="/about" className="hover:text-accent transition-colors duration-300">Tentang Kami</a></li>
            <li><a href="/menu" className="hover:text-accent transition-colors duration-300">Menu</a></li>
            <li><a href="/gallery" className="hover:text-accent transition-colors duration-300">Galeri</a></li>
            <li><a href="/contact" className="hover:text-accent transition-colors duration-300">Kontak</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-4">Hubungi Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Jl. Kenangan Indah No. 123, Jakarta</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} />
              <span>(021) 123-4567</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} />
              <span>info@polilah.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={18} />
              <span>Setiap Hari: 08:00 - 21:00 WIB</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-indigo-600 mt-8 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} Warung Nasi Uduk Po Lilah. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer