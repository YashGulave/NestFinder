import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import PropertyCard from '../components/PropertyCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getFavourites } from '../services/api';

const Favourites = () => {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = () => {
    getFavourites()
      .then((res) => setFavourites(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">My Favourites</h1>
        {loading ? (
          <LoadingSpinner size="lg" />
        ) : favourites.length === 0 ? (
          <p className="text-gray-500 text-center py-16">No favourites saved yet. Start exploring!</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {favourites.map((p) => (
              <PropertyCard key={p._id} property={p} onFavouriteToggle={fetch} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Favourites;

