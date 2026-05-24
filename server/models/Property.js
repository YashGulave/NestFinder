import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    type: { type: String, enum: ['rent', 'buy'], required: true },
    category: {
      type: String,
      enum: ['flat', 'house', 'PG', 'hostel', 'commercial'],
      required: true,
    },
    city: { type: String, required: true },
    locality: { type: String, required: true },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    price: { type: Number, required: true },
    bhk: { type: Number, default: 1 },
    furnishing: {
      type: String,
      enum: ['unfurnished', 'semi-furnished', 'fully-furnished'],
      default: 'unfurnished',
    },
    amenities: [{ type: String }],
    images: [{ type: String }],
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    verified: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['available', 'sold', 'rented'],
      default: 'available',
    },
  },
  { timestamps: true }
);

const Property = mongoose.model('Property', propertySchema);
export default Property;
