import Booking from '../models/Booking.js';
import Property from '../models/Property.js';

// @desc    Create booking (site visit)
// @route   POST /api/bookings
export const createBooking = async (req, res) => {
  try {
    const { propertyId, visitDate, visitTime, notes } = req.body;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const booking = await Booking.create({
      propertyId,
      userId: req.user._id,
      ownerId: property.ownerId,
      visitDate,
      visitTime,
      notes: notes || '',
    });

    const populated = await booking.populate([
      { path: 'propertyId', select: 'title city locality price images' },
      { path: 'userId', select: 'name email phone' },
    ]);

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's bookings
// @route   GET /api/bookings/my
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('propertyId', 'title city locality price images type')
      .populate('ownerId', 'name email phone')
      .sort({ visitDate: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get owner's bookings
// @route   GET /api/bookings/owner
export const getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ ownerId: req.user._id })
      .populate('propertyId', 'title city locality price images')
      .populate('userId', 'name email phone')
      .sort({ visitDate: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
export const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = req.body.status;
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
