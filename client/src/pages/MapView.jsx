import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import PropertyMap from '../components/PropertyMap';
import LoadingSpinner from '../components/LoadingSpinner';
import { getProperties } from '../services/api';

const MapView = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProperties({})
      .then((res) => setProperties(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Property Map</h1>
        {loading ? (
          <LoadingSpinner size="lg" />
        ) : (
          <PropertyMap properties={properties} zoom={6} />
        )}
      </div>
    </Layout>
  );
};

export default MapView;

