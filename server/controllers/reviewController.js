import Review from '../models/Review.js';

// @desc    Create review for owner
// @route   POST /api/reviews
export const createReview = async (req, res) => {
  try {
    const { ownerId, propertyId, rating, comment } = req.body;

    const existing = await Review.findOne({
      userId: req.user._id,
      propertyId,
    });

    if (existing) {
      return res.status(400).json({ message: 'You already reviewed this property' });
    }

    const review = await Review.create({
      ownerId,
      propertyId,
      userId: req.user._id,
      rating,
      comment,
    });

    const populated = await review.populate('userId', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for an owner
// @route   GET /api/reviews/owner/:ownerId
export const getOwnerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ ownerId: req.params.ownerId })
      .populate('userId', 'name')
      .populate('propertyId', 'title')
      .sort({ createdAt: -1 });

    const avgRating =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    res.json({ reviews, avgRating: Math.round(avgRating * 10) / 10, total: reviews.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
