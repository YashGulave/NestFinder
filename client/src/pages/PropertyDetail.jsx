import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PropertyCard from '../components/PropertyCard';
import PropertyChatbot from '../components/PropertyChatbot';
import PropertyMap from '../components/PropertyMap';
import LoadingSpinner from '../components/LoadingSpinner';
import { getPropertyById, createBooking, createReview, getOwnerReviews } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FiMapPin, FiHome, FiCheckCircle, FiStar, FiCalendar } from 'react-icons/fi';
import toast from 'react-hot-toast';

const PropertyDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [reviews, setReviews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingForm, setBookingForm] = useState({ visitDate: '', visitTime: '', notes: '' });
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data: res } = await getPropertyById(id);
        setData(res);
        if (res.property?.ownerId?._id) {
          const { data: rev } = await getOwnerReviews(res.property.ownerId._id);
          setReviews(rev);
        }
      } catch {
        toast.error('Property not found');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to book a visit');
    try {
      await createBooking({ propertyId: id, ...bookingForm });
      toast.success('Site visit booked successfully!');
      setBookingForm({ visitDate: '', visitTime: '', notes: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to leave a review');
    try {
      await createReview({
        ownerId: data.property.ownerId._id,
        propertyId: id,
        ...reviewForm,
      });
      toast.success('Review submitted!');
      const { data: rev } = await getOwnerReviews(data.property.ownerId._id);
      setReviews(rev);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Review failed');
    }
  };

  if (loading) return <Layout><LoadingSpinner size="lg" /></Layout>;
  if (!data?.property) return <Layout><p className="text-center py-16">Property not found</p></Layout>;

  const { property, similar, neighborhood } = data;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 gap-2 rounded-xl overflow-hidden h-72">
              {(property.images || []).slice(0, 4).map((img, i) => (
                <img key={i} src={img} alt="" className={`object-cover w-full h-full ${i === 0 ? 'col-span-2 row-span-2' : ''}`} />
              ))}
            </div>

            <div>
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-2xl font-bold">{property.title}</h1>
                {property.verified && (
                  <span className="flex items-center gap-1 text-green-600 text-sm shrink-0">
                    <FiCheckCircle /> Verified
                  </span>
                )}
              </div>
              <p className="text-gray-500 flex items-center gap-1 mt-1">
                <FiMapPin /> {property.locality}, {property.city}
              </p>
              <p className="text-2xl font-bold text-primary-600 mt-2">
                ₹{property.price?.toLocaleString('en-IN')}
                <span className="text-sm text-gray-500 font-normal"> /{property.type}</span>
              </p>
              <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-600">
                <span className="bg-gray-100 px-3 py-1 rounded-full">{property.bhk} BHK</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full capitalize">{property.category}</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full capitalize">{property.furnishing}</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full capitalize">{property.status}</span>
              </div>
            </div>

            <div>
              <h2 className="font-semibold mb-2">Description</h2>
              <p className="text-gray-600">{property.description}</p>
            </div>

            {property.amenities?.length > 0 && (
              <div>
                <h2 className="font-semibold mb-2">Amenities</h2>
                <div className="flex flex-wrap gap-2">
                  {property.amenities.map((a) => (
                    <span key={a} className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm">{a}</span>
                  ))}
                </div>
              </div>
            )}

            <PropertyMap properties={[property]} />

            {/* Neighborhood Insights */}
            <div>
              <h2 className="font-semibold mb-4">Neighborhood Insights</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {['schools', 'hospitals', 'transport'].map((type) => (
                  <div key={type} className="bg-white rounded-xl border p-4">
                    <h3 className="font-medium capitalize mb-2 text-primary-700">{type}</h3>
                    <ul className="space-y-2">
                      {(neighborhood?.[type] || []).map((item, i) => (
                        <li key={i} className="text-sm text-gray-600">
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-xs">{item.distance} {item.rating && `· ★ ${item.rating}`}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Similar Properties */}
            {similar?.length > 0 && (
              <div>
                <h2 className="font-semibold mb-4">Similar Properties</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {similar.map((p) => <PropertyCard key={p._id} property={p} />)}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <PropertyChatbot propertyId={id} />

            {/* Owner Info & Reviews */}
            <div className="bg-white rounded-xl border p-4">
              <h3 className="font-semibold mb-2">Owner</h3>
              <p className="text-gray-800">{property.ownerId?.name}</p>
              <p className="text-sm text-gray-500">{property.ownerId?.email}</p>
              {reviews && (
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <FiStar className="text-yellow-500" />
                  <span>{reviews.avgRating} ({reviews.total} reviews)</span>
                </div>
              )}
            </div>

            {/* Book Visit */}
            <div className="bg-white rounded-xl border p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <FiCalendar /> Schedule Site Visit
              </h3>
              <form onSubmit={handleBooking} className="space-y-3">
                <input type="date" required value={bookingForm.visitDate}
                  onChange={(e) => setBookingForm({ ...bookingForm, visitDate: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm" min={new Date().toISOString().split('T')[0]} />
                <input type="time" required value={bookingForm.visitTime}
                  onChange={(e) => setBookingForm({ ...bookingForm, visitTime: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm" />
                <textarea placeholder="Notes (optional)" value={bookingForm.notes}
                  onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm" rows={2} />
                <button type="submit" className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 text-sm font-medium">
                  Book Visit
                </button>
              </form>
            </div>

            {/* Leave Review */}
            {user && (
              <div className="bg-white rounded-xl border p-4">
                <h3 className="font-semibold mb-3">Rate Owner</h3>
                <form onSubmit={handleReview} className="space-y-3">
                  <select value={reviewForm.rating} onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                    className="w-full border rounded-lg px-3 py-2 text-sm">
                    {[5,4,3,2,1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
                  </select>
                  <textarea required placeholder="Your review..." value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm" rows={3} />
                  <button type="submit" className="w-full bg-gray-800 text-white py-2 rounded-lg text-sm">Submit Review</button>
                </form>
                {reviews?.reviews?.map((r) => (
                  <div key={r._id} className="mt-3 pt-3 border-t text-sm">
                    <p className="font-medium">{r.userId?.name} · {'★'.repeat(r.rating)}</p>
                    <p className="text-gray-600">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PropertyDetail;

