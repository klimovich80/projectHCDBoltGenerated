import express from 'express';
import Booking from '../models/Booking.js';
const router = express.Router();

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const { search, status, date, type } = req.query;
    let query = {};

    if (status) {
      query.status = status;
    }

    if (type) {
      query.type = type;
    }

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    const bookings = await Booking.find(query)
      .populate('member', 'name email phone')
      .populate('horse', 'name breed')
      .sort({ date: 1, time: 1 });

    // Filter by search term if provided
    let filteredBookings = bookings;
    if (search) {
      const searchLower = search.toLowerCase();
      filteredBookings = bookings.filter(booking =>
        booking.member.name.toLowerCase().includes(searchLower) ||
        booking.horse.name.toLowerCase().includes(searchLower) ||
        booking.type.toLowerCase().includes(searchLower) ||
        booking.instructor.toLowerCase().includes(searchLower)
      );
    }

    res.json(filteredBookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single booking
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('member', 'name email phone')
      .populate('horse', 'name breed');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new booking
router.post('/', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    const savedBooking = await booking.save();
    const populatedBooking = await Booking.findById(savedBooking._id)
      .populate('member', 'name email phone')
      .populate('horse', 'name breed');

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update booking
router.put('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('member', 'name email phone')
      .populate('horse', 'name breed');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete booking
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get dashboard stats
router.get('/stats/dashboard', async (req, res) => {
  try {
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const endOfWeek = new Date(today.setDate(today.getDate() - today.getDay() + 6));

    const thisWeekBookings = await Booking.countDocuments({
      date: { $gte: startOfWeek, $lte: endOfWeek }
    });

    const monthlyRevenue = await Booking.aggregate([
      {
        $match: {
          date: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
            $lt: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1)
          },
          paymentStatus: 'Paid'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$price' }
        }
      }
    ]);

    const recentBookings = await Booking.find()
      .populate('member', 'name')
      .populate('horse', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      thisWeekBookings,
      monthlyRevenue: monthlyRevenue[0]?.total || 0,
      recentBookings
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;