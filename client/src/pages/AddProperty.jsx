import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { createProperty } from '../services/api';
import toast from 'react-hot-toast';

const AddProperty = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', type: 'rent', category: 'flat',
    city: '', locality: '', price: '', bhk: '2', furnishing: 'semi-furnished',
    lat: '19.0760', lng: '72.8777',
    amenities: [],
  });
  const [images, setImages] = useState([]);

  const amenityOptions = ['Parking', 'Gym', 'WiFi', 'Lift', 'Power Backup', 'Swimming Pool', 'Security', 'Meals'];

  const toggleAmenity = (a) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(a)
        ? prev.amenities.filter((x) => x !== a)
        : [...prev.amenities, a],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createProperty({
        ...form,
        coordinates: { lat: parseFloat(form.lat), lng: parseFloat(form.lng) },
        price: Number(form.price),
        bhk: Number(form.bhk),
        images,
      });
      toast.success('Property listed successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create property');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = 'w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500';

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Add New Property</h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border p-6 space-y-4">
          <input type="text" required placeholder="Property Title" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
          <textarea required placeholder="Description" rows={4} value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} />
          <div className="grid grid-cols-2 gap-4">
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={inputClass}>
              <option value="rent">Rent</option>
              <option value="buy">Buy</option>
            </select>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass}>
              {['flat', 'house', 'PG', 'hostel', 'commercial'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" required placeholder="City" value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputClass} />
            <input type="text" required placeholder="Locality" value={form.locality}
              onChange={(e) => setForm({ ...form, locality: e.target.value })} className={inputClass} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <input type="number" required placeholder="Price" value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })} className={inputClass} />
            <select value={form.bhk} onChange={(e) => setForm({ ...form, bhk: e.target.value })} className={inputClass}>
              {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n} BHK</option>)}
            </select>
            <select value={form.furnishing} onChange={(e) => setForm({ ...form, furnishing: e.target.value })} className={inputClass}>
              {['unfurnished', 'semi-furnished', 'fully-furnished'].map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input type="number" step="any" placeholder="Latitude" value={form.lat}
              onChange={(e) => setForm({ ...form, lat: e.target.value })} className={inputClass} />
            <input type="number" step="any" placeholder="Longitude" value={form.lng}
              onChange={(e) => setForm({ ...form, lng: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Amenities</label>
            <div className="flex flex-wrap gap-2">
              {amenityOptions.map((a) => (
                <button type="button" key={a} onClick={() => toggleAmenity(a)}
                  className={`text-xs px-3 py-1 rounded-full border ${
                    form.amenities.includes(a) ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200'
                  }`}>{a}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Upload Images</label>
            <input type="file" multiple accept="image/*"
              onChange={(e) => setImages(Array.from(e.target.files))}
              className="w-full text-sm" />
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50">
            {loading ? 'Creating...' : 'List Property'}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AddProperty;

