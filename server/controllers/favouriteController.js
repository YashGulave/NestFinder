import User from '../models/User.js';
import Property from '../models/Property.js';
import { getTopRecommendations } from '../utils/recommendationEngine.js';

// @desc    Toggle favourite property
// @route   POST /api/favourites/:propertyId
export const toggleFavourite = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const propertyId = req.params.propertyId;

    const index = user.favourites.indexOf(propertyId);
    if (index > -1) {
      user.favourites.splice(index, 1);
    } else {
      user.favourites.push(propertyId);
    }

    await user.save();
    res.json({ favourites: user.favourites });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user favourites
// @route   GET /api/favourites
export const getFavourites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'favourites',
      populate: { path: 'ownerId', select: 'name email phone' },
    });
    res.json(user.favourites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get AI recommendations
// @route   GET /api/recommendations
export const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const properties = await Property.find({ status: 'available' }).populate(
      'ownerId',
      'name email phone'
    );

    const recommendations = getTopRecommendations(
      properties,
      user.preferences,
      5
    );

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
