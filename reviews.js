const express = require('express');
const router = express.Router();
const {
  getServiceReviews, createReview, likeReview, getAllReviews, adminReply
} = require('../controllers/reviewController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getAllReviews);
router.get('/service/:serviceId', getServiceReviews);
router.post('/', protect, createReview);
router.put('/:id/like', protect, likeReview);
router.put('/:id/reply', protect, adminOnly, adminReply);

module.exports = router;
