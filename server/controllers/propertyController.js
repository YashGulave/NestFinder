import Property from '../models/Property.js';
import cloudinary from '../config/cloudinary.js';
import { getNeighborhoodInsights } from '../utils/neighborhoodData.js';
import { findSimilarProperties } from '../utils/recommendationEngine.js';

// @desc    Get all properties with filters
// @route   GET /api/properties
export const getProperties = async (req, res) => {
  try {
    const {
      city,
      locality,
      minPrice,
      maxPrice,
      bhk,
      furnishing,
      amenities,
      type,
      category,
      search,
      status,
    } = req.query;

    const filter = {};

    if (city) filter.city = new RegExp(city, 'i');
    if (locality) filter.locality = new RegExp(locality, 'i');
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (bhk) filter.bhk = Number(bhk);
    if (furnishing) filter.furnishing = furnishing;
    if (status) filter.status = status;
    else filter.status = 'available';

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (amenities) {
      const amenityList = amenities.split(',');
      filter.amenities = { $all: amenityList };
    }

    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { city: new RegExp(search, 'i') },
        { locality: new RegExp(search, 'i') },
      ];
    }

    const properties = await Property.find(filter)
      .populate('ownerId', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'ownerId',
      'name email phone'
    );

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Get similar properties
    const allProperties = await Property.find({ status: 'available' });
    const similar = findSimilarProperties(property, allProperties);

    // Get neighborhood insights
    const neighborhood = getNeighborhoodInsights(property.city, property.locality);

    res.json({ property, similar, neighborhood });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create property
// @route   POST /api/properties
export const createProperty = async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      ownerId: req.user._id,
      coordinates: JSON.parse(req.body.coordinates || '{}'),
      amenities: req.body.amenities
        ? JSON.parse(req.body.amenities)
        : [],
      bhk: Number(req.body.bhk) || 1,
      price: Number(req.body.price),
    };

    // Upload images to Cloudinary if provided
    const images = [];
    if (req.files?.length > 0) {
      for (const file of req.files) {
        try {
          const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: 'nestfinder' },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            );
            stream.end(file.buffer);
          });
          images.push(result.secure_url);
        } catch {
          // Fallback placeholder if Cloudinary not configured
          images.push(`https://picsum.photos/seed/${Date.now()}/800/600`);
        }
      }
    }

  propertyData.images = images.length > 0 ? images : ['https://picsum.photos/seed/default/800/600'];

    const property = await Property.create(propertyData);
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (
      property.ownerId.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updates = { ...req.body };
    if (updates.coordinates) updates.coordinates = JSON.parse(updates.coordinates);
    if (updates.amenities) updates.amenities = JSON.parse(updates.amenities);
    if (updates.price) updates.price = Number(updates.price);
    if (updates.bhk) updates.bhk = Number(updates.bhk);

    const updated = await Property.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (
      property.ownerId.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await property.deleteOne();
    res.json({ message: 'Property removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get owner's properties
// @route   GET /api/properties/owner/my-listings
export const getMyListings = async (req, res) => {
  try {
    const properties = await Property.find({ ownerId: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark property as sold/rented
// @route   PUT /api/properties/:id/status
export const updatePropertyStatus = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    property.status = req.body.status;
    await property.save();
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
