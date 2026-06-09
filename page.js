'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { FiStar, FiClock, FiArrowRight, FiMapPin, FiPhone, FiAward, FiHeart, FiShield } from 'react-icons/fi';
import { GiFlowerEmblem, GiLipstick, GiNails, GiHairStrands } from 'react-icons/gi';
import { MdSpa } from 'react-icons/md';
import { servicesAPI } from '@/lib/api';

const heroSlides = [
  {
    title: 'Transform Your Beauty',
    subtitle: 'Experience luxury beauty services curated by',
    highlight: 'Gayathri Saxena',
    desc: 'Where elegance meets expertise. Premium salon services in the heart of Hyderabad.',
    bg: 'from-[#B76E79]/80 via-[#D4AF37]/50 to-[#B76E79]/80',
    img: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=1200&q=80',
  },
  {
    title: 'Bridal Bliss',
    subtitle: 'Your dream wedding look created by',
    highlight: 'Sparkle Beauty Studio',
    desc: 'Complete bridal packages with HD makeup, hair styling, and pre-bridal treatments.',
    bg: 'from-[#2D1B25]/80 via-[#B76E79]/50 to-[#2D1B25]/80',
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4aba?w=1200&q=80',
  },
  {
    title: 'Luxury Spa Retreat',
    subtitle: 'Relax, Rejuvenate & Restore at',
    highlight: 'Sparkle Beauty Studio',
    desc: 'Indulge in our signature spa treatments designed to melt your stress away.',
    bg: 'from-[#1a3a2a]/80 via-[#D4AF37]/40 to-[#1a3a2a]/80',
    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80',
  },
];

const stats = [
  { icon: FiAward, value: '10+', label: 'Years Experience' },
  { icon: FiHeart, value: '5000+', label: 'Happy Clients' },
  { icon: GiFlowerEmblem, value: '50+', label: 'Services' },
  { icon: FiShield, value: '100%', label: 'Premium Products' },
];

const categories = [
  { icon: GiHairStrands, name: 'Hair Services', color: 'from-pink-400 to-rose-500', count: '12 services' },
  { icon: GiFlowerEmblem, name: 'Facials', color: 'from-amber-400 to-yellow-500', count: '8 services' },
  { icon: GiLipstick, name: 'Makeup', color: 'from-red-400 to-pink-500', count: '6 services' },
  { icon: MdSpa, name: 'Spa & Wellness', color: 'from-teal-400 to-green-500', count: '7 services' },
  { icon: GiNails, name: 'Nails', color: 'from-purple-400 to-indigo-500', count: '5 services' },
  { icon: GiFlowerEmblem, name: 'Bridal Packages', color: 'from-rose-500 to-pink-600', count: '4 packages' },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer',
    text: 'Absolutely magical experience! Gayathri transformed my look for my wedding. The bridal makeup was flawless and lasted all day. I received so many compliments!',
    rating: 5,
    service: 'Bridal Makeup',
    avatar: 'PS',
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: 'Sneha Reddy',
    role: 'Doctor',
    text: 'Best salon in Hyderabad, period. The gold facial left my skin glowing for weeks. Staff is professional, place is hygienic, and ambiance is absolutely luxurious.',
    rating: 5,
    service: 'Gold Facial',
    avatar: 'SR',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    name: 'Ananya Krishnan',
    role: 'Teacher',
    text: 'Keratin treatment was life-changing! My frizzy hair is now so silky and manageable. Gayathri is a true expert and the pricing is very reasonable for the quality.',
    rating: 5,
    service: 'Keratin Treatment',
    avatar: 'AK',
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Meera Patel',
    role: 'Entrepreneur',
    text: 'The Swedish massage was exactly what I needed after a stressful month. The therapist was professional and the atmosphere was so calming. Will definitely come back!',
    rating: 5,
    service: 'Swedish Massage',
    avatar: 'MP',
    color: 'from-teal-500 to-green-500',
  },
  {
    name: 'Divya Nair',
    role: 'Fashion Designer',
    text: 'I love the nail art here! The designs are so creative and unique. The gel polish lasts 3+ weeks without chipping. Great pricing and super friendly staff.',
    rating: 5,
    service: 'Nail Art',
    avatar: 'DN',
    color: 'from-indigo-500 to-purple-500',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <FiStar key={i} className={i <= rating ? 'star-filled fill-current' : 'star-empty'} size={14} />
      ))}
    </div>
  );
}

function ServiceCard({ service }) {
  return (
    <div className="salon-card overflow-hidden group cursor-pointer h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image || 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400'}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {service.isPopular && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-salon-gold to-yellow-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-gold">
            Popular
          </span>
        )}
        {service.isFeatured && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-salon-darkrose to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-salon-darkrose font-medium mb-1">{service.category}</p>
        <h3 className="font-display font-semibold text-gray-800 text-base mb-2 leading-tight group-hover:text-salon-darkrose transition-colors">
          {service.name}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed mb-3 flex-1 line-clamp-2">{service.description}</p>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <StarRating rating={Math.round(service.rating)} />
              <span className="text-xs text-gray-500">({service.reviewCount || 0})</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <FiClock size={12} />
            <span>{service.duration} min</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold gradient-text">₹{service.price.toLocaleString('en-IN')}</span>
          <Link
            href={`/booking?service=${service._id}`}
            className="bg-gradient-to-r from-salon-darkrose to-salon-gold text-white text-xs font-semibold px-4 py-2 rounded-full hover:shadow-gold hover:scale-105 transition-all duration-200"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [featuredServices, setFeaturedServices] = useState([]);
  const [popularServices, setPopularServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const [featRes, popRes] = await Promise.all([
          servicesAPI.getAll({ featured: true }),
          servicesAPI.getAll({ popular: true }),
        ]);
        setFeaturedServices(featRes.data.services?.slice(0, 8) || []);
        setPopularServices(popRes.data.services?.slice(0, 6) || []);
      } catch (err) {
        const mockServices = [
          { _id: '1', name: 'Gold Facial', category: 'Facials', price: 2199, duration: 90, rating: 4.8, reviewCount: 73, isPopular: true, isFeatured: true, bookingCount: 142, description: 'Luxurious 24K gold facial for instant glow.', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400' },
          { _id: '2', name: 'Haircut & Styling', category: 'Hair Services', price: 599, duration: 60, rating: 4.8, reviewCount: 124, isPopular: true, isFeatured: true, description: 'Professional haircut with blow dry.', image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400' },
          { _id: '3', name: 'Swedish Massage', category: 'Spa & Wellness', price: 1999, duration: 60, rating: 4.9, reviewCount: 98, isPopular: true, isFeatured: true, description: 'Full body relaxing Swedish massage.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400' },
          { _id: '4', name: 'Bridal Makeup', category: 'Bridal Packages', price: 12999, duration: 240, rating: 5.0, reviewCount: 28, isFeatured: true, description: 'Complete bridal makeup package.', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4aba?w=400' },
          { _id: '5', name: 'Manicure + Gel', category: 'Nails', price: 699, duration: 60, rating: 4.7, reviewCount: 145, isPopular: true, description: 'Relaxing manicure with gel polish.', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400' },
          { _id: '6', name: 'Keratin Treatment', category: 'Hair Services', price: 3499, duration: 180, rating: 4.9, reviewCount: 67, isPopular: true, isFeatured: true, description: 'Professional keratin smoothing treatment.', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400' },
        ];
        setFeaturedServices(mockServices);
        setPopularServices(mockServices.filter(s => s.isPopular));
      } finally {
        setLoading(false);
      }
    };
    loadServices();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] max-h-[900px]">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="h-full"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full">
                <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg}`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-4 max-w-4xl mx-auto">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <p className="text-pink-200 text-sm md:text-base font-medium mb-3 tracking-widest uppercase">
                        {slide.subtitle}
                      </p>
                      <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-3 leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-2xl md:text-3xl font-display italic text-yellow-300 mb-4">
                        {slide.highlight}
                      </p>
                      <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-8">
                        {slide.desc}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/booking" className="bg-gradient-to-r from-salon-gold to-yellow-400 text-white font-bold px-8 py-4 rounded-full text-lg hover:shadow-gold hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
                          Book Appointment <FiArrowRight />
                        </Link>
                        <Link href="/services" className="glass text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-white/30 transition-all duration-300">
                          Explore Services
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-white/60 text-xs tracking-widest">SCROLL DOWN</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-[#2D1B25] to-[#4a1f30] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-salon-gold/20 to-salon-darkrose/20 flex items-center justify-center mx-auto mb-3 border border-salon-gold/30">
                  <s.icon className="text-salon-gold text-2xl" />
                </div>
                <p className="text-3xl font-display font-bold gold-text">{s.value}</p>
                <p className="text-gray-400 text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-salon-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">Choose from our wide range of premium beauty services</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Link href={`/services?category=${encodeURIComponent(cat.name)}`}
                  className="block text-center p-5 rounded-2xl bg-white shadow-salon hover:shadow-salon-lg transition-all duration-300 group">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <cat.icon className="text-white text-2xl" />
                  </div>
                  <p className="font-semibold text-gray-800 text-sm leading-tight mb-1">{cat.name}</p>
                  <p className="text-xs text-gray-400">{cat.count}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="section-title">Featured Services</h2>
            <p className="section-subtitle">Handpicked premium treatments for your best self</p>
          </motion.div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="rounded-2xl overflow-hidden">
                  <div className="skeleton h-48 w-full" />
                  <div className="p-4 space-y-3">
                    <div className="skeleton h-4 w-2/3 rounded" />
                    <div className="skeleton h-6 w-full rounded" />
                    <div className="skeleton h-3 w-full rounded" />
                    <div className="skeleton h-10 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={20}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              navigation
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 4 },
              }}
              className="pb-12"
            >
              {featuredServices.map((service) => (
                <SwiperSlide key={service._id} className="h-auto">
                  <ServiceCard service={service} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
          <div className="text-center mt-6">
            <Link href="/services" className="btn-outline inline-flex items-center gap-2">
              View All Services <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      {popularServices.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-salon-cream to-pink-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-between mb-10">
              <div>
                <h2 className="section-title mb-1">Most Popular</h2>
                <p className="text-gray-500">Customer favourites at Sparkle Beauty Studio</p>
              </div>
              <Link href="/services?sortBy=popularity" className="text-salon-darkrose font-medium hover:text-salon-gold transition-colors hidden md:flex items-center gap-1">
                See All <FiArrowRight />
              </Link>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularServices.map((service, i) => (
                <motion.div key={service._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                  <ServiceCard service={service} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-[#2D1B25] to-[#4a1f30] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
              What Our <span className="gold-text">Clients Say</span>
            </h2>
            <p className="text-gray-400 text-lg">Real experiences from our happy customers</p>
          </motion.div>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="glass-dark rounded-2xl p-6 h-full border border-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-lg`}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{t.name}</p>
                      <p className="text-gray-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                  <StarRating rating={t.rating} />
                  <p className="text-gray-300 text-sm leading-relaxed mt-3 mb-4">"{t.text}"</p>
                  <span className="text-xs text-salon-gold bg-salon-gold/10 px-3 py-1 rounded-full">{t.service}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* About / Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-salon-darkrose font-medium text-sm tracking-widest uppercase mb-2">About Us</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
                The Sparkle Experience
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-5">
                Welcome to Sparkle Beauty Studio, Hyderabad's premier beauty destination founded by <strong>Gayathri Saxena</strong>. With over 10 years of expertise, we bring you world-class beauty services with a personal touch.
              </p>
              <p className="text-gray-500 text-base leading-relaxed mb-6">
                Our team of certified beauty professionals uses only premium, skin-safe products to ensure the best results. From everyday glam to grand occasions, we make every visit a luxurious experience.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Premium Products', desc: 'International brands only' },
                  { label: 'Expert Team', desc: 'Certified professionals' },
                  { label: 'Hygienic Setup', desc: 'Sterilized equipment' },
                  { label: 'Best Prices', desc: 'Value for money' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-salon-blush flex items-center justify-center flex-shrink-0">
                      <GiFlowerEmblem className="text-salon-darkrose text-sm" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{item.label}</p>
                      <p className="text-gray-400 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/booking" className="btn-primary inline-flex items-center gap-2">
                Book Your Appointment <FiArrowRight />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-salon-lg">
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80" alt="Sparkle Beauty Studio" className="w-full h-[450px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B25]/40 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-salon p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-salon-gold to-yellow-400 flex items-center justify-center">
                  <FiStar className="text-white text-xl fill-current" />
                </div>
                <div>
                  <p className="text-2xl font-bold gradient-text">4.9/5</p>
                  <p className="text-xs text-gray-500">Average Rating</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-salon-darkrose to-salon-gold text-white rounded-2xl p-4 shadow-salon">
                <p className="text-2xl font-bold">5000+</p>
                <p className="text-xs text-white/80">Happy Clients</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-salon-darkrose via-pink-500 to-salon-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <GiFlowerEmblem className="text-white/40 text-6xl mx-auto mb-4" />
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
              Ready to Sparkle?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Book your appointment today and experience the magic of Sparkle Beauty Studio. Your transformation awaits!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="bg-white text-salon-darkrose font-bold px-8 py-4 rounded-full text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
                Book Appointment Now <FiArrowRight />
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'}?text=${encodeURIComponent('Hi! I would like to book an appointment at Sparkle Beauty Studio.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-all duration-300 inline-flex items-center gap-2"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="section-title">Find Us</h2>
              <p className="text-gray-500 mb-6">Visit us at our luxurious salon in Banjara Hills, Hyderabad</p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-salon-blush flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="text-salon-darkrose" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Address</p>
                    <p className="text-gray-500 text-sm">Plot 42, Road No. 10, Banjara Hills,<br />Hyderabad, Telangana 500034</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-salon-blush flex items-center justify-center flex-shrink-0">
                    <FiPhone className="text-salon-darkrose" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Phone</p>
                    <a href="tel:+919876543210" className="text-salon-darkrose hover:text-salon-gold transition-colors">+91 98765 43210</a>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-salon-cream rounded-2xl">
                <p className="font-semibold text-gray-800 mb-2">Working Hours</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  <span>Monday – Saturday</span><span className="font-medium text-salon-darkrose">9:00 AM – 8:00 PM</span>
                  <span>Sunday</span><span className="font-medium text-salon-darkrose">10:00 AM – 6:00 PM</span>
                </div>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-salon-lg h-80 bg-gradient-to-br from-salon-blush to-pink-100 flex items-center justify-center">
              <div className="text-center">
                <FiMapPin className="text-salon-darkrose text-5xl mx-auto mb-3" />
                <p className="text-gray-600 font-medium">Banjara Hills, Hyderabad</p>
                <a href="https://maps.google.com/?q=Banjara+Hills+Hyderabad" target="_blank" rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-salon-darkrose font-medium hover:text-salon-gold transition-colors text-sm">
                  Open in Google Maps <FiArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
