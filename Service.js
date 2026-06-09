const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Hair Services',
      'Skin Care',
      'Facials',
      'Waxing',
      'Threading',
      'Makeup',
      'Nails',
      'Spa & Wellness',
      'Bridal Packages',
    ],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    comment: 'Duration in minutes',
  },
  image: {
    type: String,
    default: '',
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  isPopular: {
    type: Boolean,
    default: false,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  tags: [String],
  includes: [String],
  bookingCount: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

serviceSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Service', serviceSchema);
