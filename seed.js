require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Service = require('./models/Service');
const Review = require('./models/Review');

const services = [
  // Hair Services
  {
    name: 'Haircut & Styling',
    description: 'Professional haircut with blow dry and styling by expert stylists. Includes consultation, wash, cut, and finish.',
    category: 'Hair Services',
    price: 599,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=500',
    rating: 4.8,
    reviewCount: 124,
    isPopular: true,
    isFeatured: true,
    bookingCount: 340,
    tags: ['haircut', 'styling', 'blowdry'],
    includes: ['Consultation', 'Hair Wash', 'Cut', 'Blow Dry', 'Styling'],
  },
  {
    name: 'Hair Coloring - Global',
    description: 'Full head hair color transformation with premium ammonia-free colors. Includes toning and conditioning treatment.',
    category: 'Hair Services',
    price: 1999,
    duration: 120,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500',
    rating: 4.7,
    reviewCount: 89,
    isPopular: true,
    isFeatured: true,
    bookingCount: 210,
    tags: ['hair color', 'coloring', 'highlights'],
    includes: ['Color Consultation', 'Ammonia-Free Color', 'Toning', 'Deep Conditioning', 'Styling'],
  },
  {
    name: 'Keratin Treatment',
    description: 'Professional keratin smoothing treatment for frizz-free, silky smooth hair. Results last 3-5 months.',
    category: 'Hair Services',
    price: 3499,
    duration: 180,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=500',
    rating: 4.9,
    reviewCount: 67,
    isPopular: true,
    bookingCount: 156,
    tags: ['keratin', 'smoothing', 'frizz-free'],
    includes: ['Keratin Treatment', 'Blow Dry', 'Straightening', 'Post-care Kit'],
  },
  {
    name: 'Hair Spa & Deep Conditioning',
    description: 'Rejuvenating hair spa with deep conditioning mask, scalp massage, and steam treatment for lustrous hair.',
    category: 'Hair Services',
    price: 899,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=500',
    rating: 4.6,
    reviewCount: 102,
    bookingCount: 198,
    tags: ['hair spa', 'conditioning', 'scalp massage'],
    includes: ['Scalp Massage', 'Deep Conditioning Mask', 'Steam Treatment', 'Hair Pack'],
  },
  {
    name: 'Balayage & Highlights',
    description: 'Trendy balayage or highlights for a sun-kissed, natural look. Customized to your hair type and preference.',
    category: 'Hair Services',
    price: 2999,
    duration: 150,
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=500',
    rating: 4.8,
    reviewCount: 78,
    isFeatured: true,
    bookingCount: 134,
    tags: ['balayage', 'highlights', 'ombre'],
    includes: ['Color Consultation', 'Balayage/Highlights', 'Toning', 'Conditioning', 'Styling'],
  },

  // Skin Care
  {
    name: 'Deep Cleansing Facial',
    description: 'Thorough skin cleansing with extraction of blackheads and whiteheads. Leaves skin radiant and refreshed.',
    category: 'Skin Care',
    price: 799,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500',
    rating: 4.7,
    reviewCount: 156,
    isPopular: true,
    isFeatured: true,
    bookingCount: 289,
    tags: ['cleansing', 'facial', 'skin care'],
    includes: ['Cleansing', 'Exfoliation', 'Steam', 'Extraction', 'Mask', 'Moisturizer'],
  },
  {
    name: 'Vitamin C Brightening Facial',
    description: 'Illuminating facial with Vitamin C serums to brighten dull skin, reduce dark spots and even skin tone.',
    category: 'Skin Care',
    price: 1299,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=500',
    rating: 4.8,
    reviewCount: 92,
    isPopular: true,
    bookingCount: 167,
    tags: ['vitamin c', 'brightening', 'glow'],
    includes: ['Cleansing', 'Vitamin C Serum', 'Brightening Mask', 'SPF Moisturizer'],
  },
  {
    name: 'Anti-Aging Facial',
    description: 'Advanced anti-aging treatment with peptides and retinol to reduce fine lines, wrinkles and firm skin.',
    category: 'Facials',
    price: 1799,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=500',
    rating: 4.9,
    reviewCount: 48,
    isFeatured: true,
    bookingCount: 98,
    tags: ['anti-aging', 'wrinkles', 'firming'],
    includes: ['Assessment', 'Peptide Serum', 'Retinol Treatment', 'Collagen Mask', 'Eye Treatment'],
  },
  {
    name: 'Gold Facial',
    description: 'Luxurious 24K gold facial for instant glow, skin brightening and anti-aging benefits.',
    category: 'Facials',
    price: 2199,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500',
    rating: 4.8,
    reviewCount: 73,
    isPopular: true,
    isFeatured: true,
    bookingCount: 142,
    tags: ['gold facial', 'luxury', 'glow'],
    includes: ['24K Gold Serum', 'Gold Mask', 'Massage', 'Moisturizer'],
  },
  {
    name: 'O3+ Facial',
    description: 'Professional O3+ facial treatment targeting specific skin concerns. Suitable for all skin types.',
    category: 'Facials',
    price: 999,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=500',
    rating: 4.6,
    reviewCount: 88,
    bookingCount: 176,
    tags: ['o3+', 'professional', 'treatment'],
    includes: ['Cleansing', 'Scrub', 'Massage', 'Mask', 'Serum', 'Moisturizer'],
  },

  // Waxing
  {
    name: 'Full Body Waxing',
    description: 'Complete full body waxing using premium Rica or chocolate wax for smooth, long-lasting results.',
    category: 'Waxing',
    price: 1499,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500',
    rating: 4.5,
    reviewCount: 134,
    isPopular: true,
    bookingCount: 267,
    tags: ['waxing', 'full body', 'smooth'],
    includes: ['Pre-wax Oil', 'Rica/Chocolate Wax', 'Soothing Lotion', 'Post-wax Care'],
  },
  {
    name: 'Bikini Waxing',
    description: 'Precision bikini waxing with hygienic practices and premium wax for sensitive skin.',
    category: 'Waxing',
    price: 599,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500',
    rating: 4.4,
    reviewCount: 67,
    bookingCount: 123,
    tags: ['bikini wax', 'sensitive', 'precision'],
    includes: ['Prep', 'Premium Wax', 'Soothing Gel'],
  },
  {
    name: 'Arms & Underarms Waxing',
    description: 'Smooth arms and underarms waxing with Rica wax for gentle and effective hair removal.',
    category: 'Waxing',
    price: 299,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=500',
    rating: 4.5,
    reviewCount: 198,
    bookingCount: 312,
    tags: ['arms wax', 'underarms', 'smooth'],
    includes: ['Pre-wax Prep', 'Rica Wax', 'Post-wax Lotion'],
  },

  // Threading
  {
    name: 'Eyebrow Threading & Shaping',
    description: 'Expert eyebrow shaping and threading for perfectly arched brows that frame your face beautifully.',
    category: 'Threading',
    price: 99,
    duration: 15,
    image: 'https://images.unsplash.com/photo-1502781252888-9143ba7f074e?w=500',
    rating: 4.7,
    reviewCount: 312,
    isPopular: true,
    bookingCount: 567,
    tags: ['eyebrow', 'threading', 'shaping'],
    includes: ['Threading', 'Shaping', 'Finishing'],
  },
  {
    name: 'Full Face Threading',
    description: 'Complete facial threading including eyebrows, upper lip, chin, forehead and sides.',
    category: 'Threading',
    price: 199,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=500',
    rating: 4.6,
    reviewCount: 234,
    isPopular: true,
    bookingCount: 423,
    tags: ['face threading', 'full face', 'complete'],
    includes: ['Eyebrows', 'Upper Lip', 'Chin', 'Forehead', 'Sides'],
  },

  // Makeup
  {
    name: 'Party Makeup',
    description: 'Glamorous party makeup with long-lasting products. Perfect for events, celebrations, and special occasions.',
    category: 'Makeup',
    price: 1499,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1487412840831-e38a56e5bcdb?w=500',
    rating: 4.8,
    reviewCount: 89,
    isPopular: true,
    isFeatured: true,
    bookingCount: 178,
    tags: ['party makeup', 'glam', 'event'],
    includes: ['Base Prep', 'Foundation', 'Eye Makeup', 'Contouring', 'Lip', 'Setting Spray'],
  },
  {
    name: 'Engagement / Cocktail Makeup',
    description: 'Premium makeup for engagement ceremonies and cocktail parties. Soft glam to full glam as per preference.',
    category: 'Makeup',
    price: 2499,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500',
    rating: 4.9,
    reviewCount: 56,
    bookingCount: 112,
    tags: ['engagement', 'cocktail', 'premium'],
    includes: ['Skin Prep', 'HD Foundation', 'Eye Glam', 'Highlight', 'Airbrush', 'Setting'],
  },
  {
    name: 'Saree Draping + Makeup',
    description: 'Professional saree draping with matching makeup for festivals, pujas, and traditional occasions.',
    category: 'Makeup',
    price: 1999,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500',
    rating: 4.7,
    reviewCount: 78,
    bookingCount: 145,
    tags: ['saree draping', 'traditional', 'puja'],
    includes: ['Saree Draping', 'Blouse Styling', 'Makeup', 'Bindi', 'Hair Bun'],
  },

  // Nails
  {
    name: 'Manicure + Gel Polish',
    description: 'Relaxing manicure with cuticle care, nail shaping, and long-lasting gel polish in your choice of color.',
    category: 'Nails',
    price: 699,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500',
    rating: 4.7,
    reviewCount: 145,
    isPopular: true,
    bookingCount: 223,
    tags: ['manicure', 'gel polish', 'nails'],
    includes: ['Soak', 'Cuticle Care', 'Nail Shaping', 'Scrub', 'Massage', 'Gel Polish'],
  },
  {
    name: 'Pedicure + Gel Polish',
    description: 'Luxury pedicure with foot soak, scrub, massage, and gel polish for beautiful feet.',
    category: 'Nails',
    price: 899,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=500',
    rating: 4.8,
    reviewCount: 134,
    isPopular: true,
    bookingCount: 198,
    tags: ['pedicure', 'gel polish', 'foot care'],
    includes: ['Foot Soak', 'Scrub', 'Cuticle Care', 'Massage', 'Paraffin', 'Gel Polish'],
  },
  {
    name: 'Nail Art & Extensions',
    description: 'Creative nail art designs and acrylic/gel extensions to express your unique style.',
    category: 'Nails',
    price: 1299,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500',
    rating: 4.6,
    reviewCount: 67,
    isFeatured: true,
    bookingCount: 134,
    tags: ['nail art', 'extensions', 'gel nails'],
    includes: ['Base Prep', 'Extensions/Gel', 'Design', 'Top Coat', 'Nail Care'],
  },

  // Spa & Wellness
  {
    name: 'Swedish Body Massage',
    description: 'Full body relaxing Swedish massage to release stress, improve circulation and rejuvenate the body.',
    category: 'Spa & Wellness',
    price: 1999,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500',
    rating: 4.9,
    reviewCount: 98,
    isPopular: true,
    isFeatured: true,
    bookingCount: 189,
    tags: ['massage', 'swedish', 'relaxation'],
    includes: ['Full Body Massage', 'Aromatherapy', 'Hot Towels', 'Herbal Tea'],
  },
  {
    name: 'Deep Tissue Massage',
    description: 'Therapeutic deep tissue massage targeting muscle knots and chronic tension for pain relief.',
    category: 'Spa & Wellness',
    price: 2499,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=500',
    rating: 4.8,
    reviewCount: 67,
    bookingCount: 145,
    tags: ['deep tissue', 'therapeutic', 'pain relief'],
    includes: ['Consultation', 'Deep Tissue Work', 'Hot Stone Option', 'Post-massage Stretch'],
  },
  {
    name: 'Moroccan Bath (Hammam)',
    description: 'Luxurious Moroccan hammam experience with black soap, kessa glove, ghassoul clay mask and argan oil.',
    category: 'Spa & Wellness',
    price: 3499,
    duration: 120,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500',
    rating: 4.9,
    reviewCount: 34,
    isFeatured: true,
    bookingCount: 67,
    tags: ['hammam', 'moroccan bath', 'luxury spa'],
    includes: ['Black Soap', 'Steam', 'Kessa Scrub', 'Ghassoul Mask', 'Argan Oil Massage'],
  },
  {
    name: 'Foot Reflexology',
    description: 'Therapeutic foot massage based on reflexology principles to improve overall health and wellness.',
    category: 'Spa & Wellness',
    price: 999,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=500',
    rating: 4.7,
    reviewCount: 89,
    bookingCount: 167,
    tags: ['reflexology', 'foot massage', 'wellness'],
    includes: ['Foot Soak', 'Reflexology Massage', 'Pressure Points', 'Moisturizer'],
  },

  // Bridal Packages
  {
    name: 'Bridal Makeup Package',
    description: 'Complete bridal makeup including pre-bridal skin prep, HD bridal makeup, hair styling, and saree draping.',
    category: 'Bridal Packages',
    price: 12999,
    duration: 240,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4aba?w=500',
    rating: 5.0,
    reviewCount: 28,
    isFeatured: true,
    bookingCount: 45,
    tags: ['bridal', 'wedding', 'complete package'],
    includes: ['HD Bridal Makeup', 'Hair Styling', 'Saree Draping', 'Jewelry Setup', 'Touch-up Kit'],
  },
  {
    name: 'Pre-Bridal Package (Full)',
    description: '7 session pre-bridal package including facials, body polishing, waxing, bleaching, threading, and hair treatment.',
    category: 'Bridal Packages',
    price: 18999,
    duration: 480,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500',
    rating: 4.9,
    reviewCount: 19,
    isFeatured: true,
    bookingCount: 34,
    tags: ['pre-bridal', 'glow package', 'complete bridal'],
    includes: ['7 Sessions', 'Facial x3', 'Body Polishing', 'Waxing', 'Bleaching', 'Hair Spa x2', 'Threading'],
  },
  {
    name: 'Mehndi + Makeup Combo',
    description: 'Haldi/Mehndi ceremony makeup with traditional elements and festive look.',
    category: 'Bridal Packages',
    price: 3999,
    duration: 120,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500',
    rating: 4.8,
    reviewCount: 42,
    bookingCount: 78,
    tags: ['mehndi', 'haldi', 'ceremony'],
    includes: ['Haldi/Mehndi Makeup', 'Hair Styling', 'Traditional Look', 'Accessories'],
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    rating: 5,
    comment: 'Absolutely amazing experience! The bridal makeup by Gayathri was stunning. All my wedding photos came out perfect. Highly recommended!',
    service: 'Bridal Makeup Package',
  },
  {
    name: 'Sneha Reddy',
    rating: 5,
    comment: 'Best salon in Hyderabad! The gold facial left my skin glowing for weeks. The staff is professional and the ambiance is luxurious.',
    service: 'Gold Facial',
  },
  {
    name: 'Ananya Krishnan',
    rating: 5,
    comment: 'The keratin treatment transformed my frizzy hair. Gayathri and her team are experts. Will definitely be coming back every month!',
    service: 'Keratin Treatment',
  },
];

async function seed() {
  try {
    await connectDB();
    console.log('🌱 Starting seed...');

    await User.deleteMany({});
    await Service.deleteMany({});

    const adminPassword = await bcrypt.hash('Admin@123', 12);
    const admin = await User.create({
      name: 'Gayathri Saxena',
      email: 'gayathri@sparklebeauty.com',
      phone: '9876543210',
      password: adminPassword,
      role: 'admin',
      city: 'Hyderabad',
    });
    console.log('✅ Admin created:', admin.email);

    const customerPassword = await bcrypt.hash('Customer@123', 12);
    await User.create([
      { name: 'Priya Sharma', email: 'priya@example.com', phone: '9876543211', password: customerPassword, role: 'customer', city: 'Hyderabad' },
      { name: 'Sneha Reddy', email: 'sneha@example.com', phone: '9876543212', password: customerPassword, role: 'customer', city: 'Hyderabad' },
      { name: 'Ananya Krishnan', email: 'ananya@example.com', phone: '9876543213', password: customerPassword, role: 'customer', city: 'Hyderabad' },
      { name: 'Meera Patel', email: 'meera@example.com', phone: '9876543214', password: customerPassword, role: 'customer', city: 'Hyderabad' },
    ]);
    console.log('✅ Sample customers created');

    const createdServices = await Service.insertMany(services);
    console.log(`✅ ${createdServices.length} services created`);

    console.log('');
    console.log('🎉 Seed completed successfully!');
    console.log('');
    console.log('Admin Login:');
    console.log('  Email: gayathri@sparklebeauty.com');
    console.log('  Password: Admin@123');
    console.log('');
    console.log('Customer Login:');
    console.log('  Email: priya@example.com');
    console.log('  Password: Customer@123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seed();
