const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllAppointments,
  updateAppointmentStatus,
  getAllCustomers,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/appointments', getAllAppointments);
router.put('/appointments/:id/status', updateAppointmentStatus);
router.get('/customers', getAllCustomers);

module.exports = router;
