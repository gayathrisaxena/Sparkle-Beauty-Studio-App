'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { FiX, FiMessageCircle } from 'react-icons/fi';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

  const quickMessages = [
    { label: '📅 Book Appointment', msg: 'Hi! I would like to book an appointment at Sparkle Beauty Studio.' },
    { label: '💆 Services & Pricing', msg: 'Hi! Can you share the services and pricing details?' },
    { label: '💍 Bridal Package', msg: 'Hi! I am interested in your bridal packages. Can you share more details?' },
    { label: '📞 Call Me Back', msg: 'Hi! Please call me back for an appointment booking.' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-2xl shadow-salon-lg border border-pink-100 w-72 overflow-hidden"
          >
            <div className="bg-green-500 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <FaWhatsapp className="text-white text-xl" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Sparkle Beauty Studio</p>
                <p className="text-green-100 text-xs">Usually replies within minutes</p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-gray-600 text-sm mb-3">How can we help you today?</p>
              <div className="space-y-2">
                {quickMessages.map((qm, i) => (
                  <a
                    key={i}
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(qm.msg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-left px-3 py-2.5 rounded-xl bg-green-50 hover:bg-green-100 text-green-800 text-sm font-medium transition-colors"
                  >
                    {qm.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors relative"
      >
        {isOpen ? <FiX size={22} /> : <FaWhatsapp size={26} />}
        {!isOpen && (
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold"
          >
            1
          </motion.span>
        )}
      </motion.button>
    </div>
  );
}
