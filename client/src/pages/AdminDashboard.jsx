import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { getAdminStats, getAdminProperties, verifyProperty, adminDeleteProperty } from '../services/api';
import toast from 'react-hot-toast';
import { FiCheck, FiTrash2 } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [statsRes, propsRes] = await Promise.all([getAdminStats(), getAdminProperties()]);
      setStats(statsRes.data);
      setProperties(propsRes.data);
    } catch {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleVerify = async (id) => {
    try {
      await verifyProperty(id);
      toast.success('Property verified!');
      fetchData();
    } catch {
      toast.error('Verification failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this listing?')) return;
    try {
      await adminDeleteProperty(id);
      toast.success('Property deleted');
      fetchData();
    } catch {
      toast.error('Delete failed');
    }
  };

  if (loading) return <Layout><LoadingSpinner size="lg" /></Layout>;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Properties', value: stats?.totalProperties },
            { label: 'Total Users', value: stats?.totalUsers },
            { label: 'Total Bookings', value: stats?.totalBookings },
            { label: 'Pending Verification', value: stats?.pendingVerification },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border p-5">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="text-3xl font-bold text-primary-600">{s.value}</p>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-semibold mb-4">Manage Listings</h2>
        <div className="space-y-3">
          {properties.map((p) => (
            <div key={p._id} className="bg-white rounded-xl border p-4 flex flex-col sm:flex-row justify-between gap-3">
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.city} · {p.locality} · Owner: {p.ownerId?.name}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${p.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {p.verified ? 'Verified' : 'Unverified'}
                </span>
              </div>
              <div className="flex gap-2">
                {!p.verified && (
                  <button onClick={() => handleVerify(p._id)}
                    className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm">
                    <FiCheck size={14} /> Verify
                  </button>
                )}
                <button onClick={() => handleDelete(p._id)}
                  className="flex items-center gap-1 bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm">
                  <FiTrash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
