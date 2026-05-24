import Property from '../models/Property.js';
import User from '../models/User.js';
import Booking from '../models/Booking.js';
import Review from '../models/Review.js';

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
export const getStats = async (req, res) => {
  try {
    const [totalProperties, totalUsers, totalBookings, verifiedCount, pendingVerification] =
      await Promise.all([
        Property.countDocuments(),
        User.countDocuments(),
        Booking.countDocuments(),
        Property.countDocuments({ verified: true }),
        Property.countDocuments({ verified: false }),
      ]);

    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    const propertiesByCity = await Property.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      totalProperties,
      totalUsers,
      totalBookings,
      verifiedCount,
      pendingVerification,
      usersByRole,
      propertiesByCity,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all properties for admin
// @route   GET /api/admin/properties
export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find()
      .populate('ownerId', 'name email')
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify a property listing
// @route   PUT /api/admin/properties/:id/verify
export const verifyProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    property.verified = true;
    await property.save();
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete property (admin)
// @route   DELETE /api/admin/properties/:id
export const adminDeleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    await property.deleteOne();
    res.json({ message: 'Property deleted by admin' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
