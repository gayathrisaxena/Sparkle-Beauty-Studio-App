const express = require('express');
const router = express.Router();
const {
  getAvailableSlots,
  createAppointment,
  getUserAppointments,
  getAppointmentById,
  cancelAppointment,
  rescheduleAppointment,
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/auth');

router.get('/slots', getAvailableSlots);
router.post('/', protect, createAppointment);
router.get('/my', protect, getUserAppointments);
router.get('/:id', protect, getAppointmentById);
router.put('/:id/cancel', protect, cancelAppointment);
router.put('/:id/reschedule', protect, rescheduleAppointment);

module.exports = router;
