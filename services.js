const express = require('express');
const router = express.Router();
const {
  getAllServices, getServiceById, createService, updateService, deleteService, getCategories
} = require('../controllers/serviceController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getAllServices);
router.get('/categories', getCategories);
router.get('/:id', getServiceById);
router.post('/', protect, adminOnly, createService);
router.put('/:id', protect, adminOnly, updateService);
router.delete('/:id', protect, adminOnly, deleteService);

module.exports = router;
