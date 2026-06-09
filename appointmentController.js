const Appointment = require('../models/Appointment');
const Service = require('../models/Service');

const generateTimeSlots = () => {
  const slots = [];
  const times = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
    '06:00 PM', '06:30 PM', '07:00 PM',
  ];
  return times;
};

exports.getAvailableSlots = async (req, res) => {
  try {
    const { date, serviceId } = req.query;
    if (!date) return res.status(400).json({ success: false, message: 'Date is required' });

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const bookedAppointments = await Appointment.find({
      date: { $gte: startOfDay, $lte: endOfDay },
      status: { $in: ['pending', 'confirmed', 'in-progress'] },
    });

    const bookedSlots = bookedAppointments.map((a) => a.timeSlot);
    const allSlots = generateTimeSlots();
    const availableSlots = allSlots.map((slot) => ({
      time: slot,
      available: !bookedSlots.includes(slot),
    }));

    res.json({ success: true, slots: availableSlots });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createAppointment = async (req, res) => {
  try {
    const { serviceId, date, timeSlot, paymentMethod, notes } = req.body;
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ success: false, message: 'Service not found' });

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const existingSlot = await Appointment.findOne({
      date: { $gte: startOfDay, $lte: endOfDay },
      timeSlot,
      status: { $in: ['pending', 'confirmed', 'in-progress'] },
    });

    if (existingSlot) {
      return res.status(400).json({ success: false, message: 'This time slot is already booked' });
    }

    const appointment = await Appointment.create({
      customer: req.user._id,
      service: serviceId,
      date: new Date(date),
      timeSlot,
      totalAmount: service.price,
      paymentMethod: paymentMethod || 'cash',
      notes: notes || '',
      customerName: req.user.name,
      customerPhone: req.user.phone,
      customerEmail: req.user.email,
      status: 'confirmed',
      paymentStatus: paymentMethod !== 'cash' ? 'paid' : 'pending',
    });

    await Service.findByIdAndUpdate(serviceId, { $inc: { bookingCount: 1 } });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('service', 'name category duration price image')
      .populate('customer', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      appointment: populatedAppointment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getUserAppointments = async (req, res) => {
  try {
    const { status } = req.query;
    let query = { customer: req.user._id };
    if (status) query.status = status;

    const appointments = await Appointment.find(query)
      .populate('service', 'name category duration price image rating')
      .sort({ date: -1 });

    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('service')
      .populate('customer', 'name email phone');

    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    if (appointment.customer._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    res.json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.cancelAppointment = async (req, res) => {
  try {
    const { reason } = req.body;
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    if (appointment.customer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (['completed', 'cancelled'].includes(appointment.status)) {
      return res.status(400).json({ success: false, message: `Cannot cancel a ${appointment.status} appointment` });
    }
    appointment.status = 'cancelled';
    appointment.cancellationReason = reason || 'Cancelled by customer';
    await appointment.save();
    res.json({ success: true, message: 'Appointment cancelled successfully', appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.rescheduleAppointment = async (req, res) => {
  try {
    const { date, timeSlot } = req.body;
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    if (appointment.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const existingSlot = await Appointment.findOne({
      _id: { $ne: appointment._id },
      date: { $gte: startOfDay, $lte: endOfDay },
      timeSlot,
      status: { $in: ['pending', 'confirmed', 'in-progress'] },
    });

    if (existingSlot) {
      return res.status(400).json({ success: false, message: 'This time slot is already booked' });
    }

    appointment.date = new Date(date);
    appointment.timeSlot = timeSlot;
    appointment.status = 'confirmed';
    await appointment.save();

    res.json({ success: true, message: 'Appointment rescheduled successfully', appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
