import { Link } from 'react-router-dom';
import { FiMapPin, FiHome, FiCheckCircle, FiHeart } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { toggleFavourite } from '../services/api';
import toast from 'react-hot-toast';
import { useState } from 'react';

const PropertyCard = ({ property, onFavouriteToggle }) => {
  const { user, refreshUser } = useAuth();
  const [favLoading, setFavLoading] = useState(false);
  const isFavourite = user?.favourites?.some(
    (f) => (typeof f === 'string' ? f : f._id)?.toString() === property._id?.toString()
  );

  const handleFavourite = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to save favourites');
      return;
    }
    setFavLoading(true);
    try {
      await toggleFavourite(property._id);
      await refreshUser?.();
      toast.success(isFavourite ? 'Removed from favourites' : 'Added to favourites');
      onFavouriteToggle?.();
    } catch {
      toast.error('Failed to update favourite');
    } finally {
      setFavLoading(false);
    }
  };

  const formatPrice = (price, type) => {
    if (type === 'buy') {
      if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
      if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
      return `₹${price.toLocaleString('en-IN')}`;
    }
    return `₹${price.toLocaleString('en-IN')}/mo`;
  };

  return (
    <Link
      to={`/properties/${property._id}`}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={property.images?.[0] || 'https://picsum.photos/seed/default/800/600'}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {property.verified && (
          <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <FiCheckCircle size={12} /> Verified
          </span>
        )}
        <span className="absolute top-3 right-3 bg-primary-600 text-white text-xs px-2 py-1 rounded-full capitalize">
          {property.type}
        </span>
        {user && (
          <button
            onClick={handleFavourite}
            disabled={favLoading}
            className="absolute bottom-3 right-3 bg-white/90 p-2 rounded-full hover:bg-white transition"
          >
            <FiHeart className={isFavourite ? 'text-red-500 fill-red-500' : 'text-gray-600'} />
          </button>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 truncate">{property.title}</h3>
        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
          <FiMapPin size={14} /> {property.locality}, {property.city}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-primary-600">
            {formatPrice(property.price, property.type)}
          </span>
          <span className="text-sm text-gray-500 flex items-center gap-1">
            <FiHome size={14} /> {property.bhk} BHK · {property.category}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
