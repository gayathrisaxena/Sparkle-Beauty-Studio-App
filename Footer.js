'use client';
import Link from 'next/link';
import { GiFlowerEmblem } from 'react-icons/gi';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiFacebook, FiYoutube } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

  return (
    <footer className="bg-gradient-to-br from-[#2D1B25] to-[#1a0f16] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-salon-darkrose to-salon-gold flex items-center justify-center">
                <GiFlowerEmblem className="text-white text-2xl" />
              </div>
              <div>
                <p className="font-display font-bold text-xl gold-text">Sparkle Beauty</p>
                <p className="text-pink-300 text-xs">Studio by Gayathri Saxena</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium beauty and wellness services in the heart of Hyderabad. Experience luxury, expertise, and transformation.
            </p>
            <div className="flex gap-3">
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all duration-200">
                <FaWhatsapp size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all duration-200">
                <FiInstagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-200">
                <FiFacebook size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-200">
                <FiYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-5 text-pink-200">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'All Services' },
                { href: '/booking', label: 'Book Appointment' },
                { href: '/dashboard', label: 'My Bookings' },
                { href: '/about', label: 'About Us' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-pink-300 transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-salon-gold" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-5 text-pink-200">Our Services</h3>
            <ul className="space-y-3 text-sm">
              {['Hair Services', 'Skin Care & Facials', 'Waxing & Threading', 'Makeup', 'Nails', 'Spa & Wellness', 'Bridal Packages'].map(s => (
                <li key={s}>
                  <Link href={`/services?category=${encodeURIComponent(s)}`} className="text-gray-400 hover:text-pink-300 transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-salon-gold" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-5 text-pink-200">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-salon-gold mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">Plot 42, Road No. 10, Banjara Hills,<br />Hyderabad, Telangana 500034</span>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-400 hover:text-pink-300 transition-colors">
                  <FiPhone className="text-salon-gold flex-shrink-0" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:gayathri@sparklebeauty.com" className="flex items-center gap-3 text-gray-400 hover:text-pink-300 transition-colors">
                  <FiMail className="text-salon-gold flex-shrink-0" />
                  gayathri@sparklebeauty.com
                </a>
              </li>
            </ul>
            <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs text-gray-400 font-medium mb-1">Working Hours</p>
              <p className="text-sm text-pink-200">Mon – Sat: 9:00 AM – 8:00 PM</p>
              <p className="text-sm text-pink-200">Sunday: 10:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© 2024 Sparkle Beauty Studio by Gayathri Saxena. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-pink-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-pink-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
