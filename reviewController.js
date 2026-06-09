const Review = require('../models/Review');
const Appointment = require('../models/Appointment');

exports.getServiceReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ service: req.params.serviceId })
      .populate('customer', 'name avatar')
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createReview = async (req, res) => {
  try {
    const { serviceId, rating, comment, appointmentId } = req.body;
    const existingReview = await Review.findOne({ customer: req.user._id, service: serviceId });
    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this service' });
    }
    const review = await Review.create({
      customer: req.user._id,
      service: serviceId,
      appointment: appointmentId,
      rating,
      comment,
      isVerified: !!appointmentId,
    });
    const populatedReview = await Review.findById(review._id).populate('customer', 'name avatar');
    res.status(201).json({ success: true, message: 'Review submitted successfully', review: populatedReview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.likeReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    const alreadyLiked = review.likes.includes(req.user._id);
    if (alreadyLiked) {
      review.likes = review.likes.filter((id) => id.toString() !== req.user._id.toString());
      review.likesCount = Math.max(0, review.likesCount - 1);
    } else {
      review.likes.push(req.user._id);
      review.likesCount += 1;
    }
    await review.save();
    res.json({ success: true, liked: !alreadyLiked, likesCount: review.likesCount });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('customer', 'name avatar')
      .populate('service', 'name category')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.adminReply = async (req, res) => {
  try {
    const { reply } = req.body;
    const review = await Review.findByIdAndUpdate(req.params.id, { adminReply: reply }, { new: true });
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    res.json({ success: true, message: 'Reply added successfully', review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
