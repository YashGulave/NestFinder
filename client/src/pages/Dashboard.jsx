import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import {
  getMyBookings, getOwnerBookings, getMyListings, getFavourites,
  downloadAgreement, createPaymentOrder, verifyPayment,
} from '../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [listings, setListings] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('bookings');

  useEffect(() => {
    const fetch = async () => {
      try {
        if (user.role === 'owner') {
          const [bRes, lRes] = await Promise.all([getOwnerBookings(), getMyListings()]);
          setBookings(bRes.data);
          setListings(lRes.data);
        } else {
          const [bRes, fRes] = await Promise.all([getMyBookings(), getFavourites()]);
          setBookings(bRes.data);
          setFavourites(fRes.data);
        }
      } catch {
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [user]);

  const handlePayToken = async (bookingId) => {
    try {
      const { data: order } = await createPaymentOrder({ bookingId });
      if (order.mock) {
        await verifyPayment({ bookingId, mock: true });
        toast.success('Token payment successful (demo mode)!');
        return;
      }
      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: 'NestFinder',
        description: 'Site Visit Token Payment',
        order_id: order.orderId,
        handler: async (response) => {
          await verifyPayment({
            bookingId,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          toast.success('Payment successful!');
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch {
      toast.error('Payment failed');
    }
  };

  const handleDownloadPDF = async (bookingId) => {
    try {
      const { data } = await downloadAgreement(bookingId);
      const url = window.URL.createObjectURL(new Blob([data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `rental-agreement-${bookingId}.pdf`;
      a.click();
      toast.success('Agreement downloaded!');
    } catch {
      toast.error('Failed to download PDF');
    }
  };

  if (loading) return <Layout><LoadingSpinner size="lg" /></Layout>;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-500 mb-6">Welcome, {user.name} ({user.role})</p>

        <div className="flex gap-2 mb-6 flex-wrap">
          {['bookings', user.role === 'owner' ? 'listings' : 'favourites'].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                tab === t ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'bookings' && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <p className="text-gray-500">No bookings yet.</p>
            ) : bookings.map((b) => (
              <div key={b._id} className="bg-white rounded-xl border p-4 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <h3 className="font-semibold">{b.propertyId?.title}</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(b.visitDate).toLocaleDateString()} at {b.visitTime}
                  </p>
                  <p className="text-sm">Status: <span className="capitalize font-medium">{b.status}</span></p>
                  <p className="text-sm">Payment: <span className="capitalize">{b.paymentStatus}</span></p>
                  {user.role === 'owner' && (
                    <p className="text-sm text-gray-600">Visitor: {b.userId?.name} ({b.userId?.phone})</p>
                  )}
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  {b.paymentStatus === 'unpaid' && user.role !== 'owner' && (
                    <button onClick={() => handlePayToken(b._id)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">
                      Pay Token (₹500)
                    </button>
                  )}
                  <button onClick={() => handleDownloadPDF(b._id)}
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-900">
                    Download Agreement PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'listings' && user.role === 'owner' && (
          <div className="space-y-4">
            <Link to="/add-property" className="inline-block bg-primary-600 text-white px-4 py-2 rounded-lg text-sm mb-4">
              + Add New Property
            </Link>
            {listings.map((p) => (
              <div key={p._id} className="bg-white rounded-xl border p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-500">{p.locality}, {p.city} · {p.status}</p>
                </div>
                <Link to={`/properties/${p._id}`} className="text-primary-600 text-sm hover:underline">View</Link>
              </div>
            ))}
          </div>
        )}

        {tab === 'favourites' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {favourites.length === 0 ? (
              <p className="text-gray-500 col-span-full">No favourites saved yet.</p>
            ) : favourites.map((p) => (
              <Link key={p._id} to={`/properties/${p._id}`} className="bg-white rounded-xl border p-4 hover:shadow-md transition">
                <img src={p.images?.[0]} alt="" className="h-32 w-full object-cover rounded-lg mb-2" />
                <h3 className="font-semibold truncate">{p.title}</h3>
                <p className="text-primary-600 font-bold">₹{p.price?.toLocaleString('en-IN')}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;

