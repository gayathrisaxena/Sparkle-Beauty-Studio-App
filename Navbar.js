'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiUser, FiLogOut, FiCalendar, FiSettings, FiChevronDown } from 'react-icons/fi';
import { GiFlowerEmblem } from 'react-icons/gi';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/booking', label: 'Book Now' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    logout();
    router.push('/');
    setUserMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-salon py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-salon-darkrose to-salon-gold flex items-center justify-center shadow-gold transition-transform duration-300 group-hover:scale-110">
              <GiFlowerEmblem className="text-white text-xl" />
            </div>
            <div>
              <span className="font-display font-bold text-lg gradient-text leading-tight block">
                Sparkle Beauty
              </span>
              <span className="text-xs text-salon-darkrose/70 font-medium -mt-1 block">
                Studio
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-all duration-200 relative group ${
                  pathname === link.href
                    ? 'text-salon-darkrose'
                    : 'text-gray-600 hover:text-salon-darkrose'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-salon-darkrose to-salon-gold transition-all duration-300 ${
                    pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-salon-blush hover:bg-pink-100 px-4 py-2 rounded-full transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-salon-darkrose to-salon-gold flex items-center justify-center text-white text-sm font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-salon-darkrose max-w-[100px] truncate">
                    {user.name?.split(' ')[0]}
                  </span>
                  <FiChevronDown className={`text-salon-darkrose transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-salon-lg border border-pink-100 overflow-hidden z-50"
                    >
                      <div className="p-3 border-b border-pink-50">
                        <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      <div className="p-2">
                        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-salon-blush text-sm text-gray-700 transition-colors">
                          <FiCalendar className="text-salon-darkrose" /> My Appointments
                        </Link>
                        <Link href="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-salon-blush text-sm text-gray-700 transition-colors">
                          <FiUser className="text-salon-darkrose" /> My Profile
                        </Link>
                        {isAdmin && (
                          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-salon-blush text-sm text-gray-700 transition-colors">
                            <FiSettings className="text-salon-darkrose" /> Admin Dashboard
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 text-sm text-red-500 transition-colors w-full"
                        >
                          <FiLogOut /> Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link href="/login" className="text-salon-darkrose font-medium hover:text-salon-gold transition-colors text-sm">
                  Sign In
                </Link>
                <Link href="/register" className="btn-primary text-sm py-2.5 px-5">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl bg-salon-blush text-salon-darkrose hover:bg-pink-100 transition-colors"
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-pink-100 shadow-salon"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-salon-blush text-salon-darkrose'
                      : 'text-gray-600 hover:bg-salon-blush hover:text-salon-darkrose'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-pink-100">
                {user ? (
                  <>
                    <div className="px-4 py-2 flex items-center gap-3 mb-1">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-salon-darkrose to-salon-gold flex items-center justify-center text-white font-bold">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <Link href="/dashboard" className="block px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-salon-blush transition-colors">My Appointments</Link>
                    <Link href="/profile" className="block px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-salon-blush transition-colors">My Profile</Link>
                    {isAdmin && (
                      <Link href="/admin" className="block px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-salon-blush transition-colors">Admin Dashboard</Link>
                    )}
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors">
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex gap-3">
                    <Link href="/login" className="flex-1 text-center border border-salon-darkrose text-salon-darkrose py-2.5 rounded-xl font-medium text-sm hover:bg-salon-blush transition-colors">Sign In</Link>
                    <Link href="/register" className="flex-1 text-center bg-gradient-to-r from-salon-darkrose to-salon-gold text-white py-2.5 rounded-xl font-medium text-sm">Get Started</Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
