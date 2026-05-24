import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import FilterSidebar from '../components/FilterSidebar';
import PropertyCard from '../components/PropertyCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getProperties } from '../services/api';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v != null)
      );
      const { data } = await getProperties(params);
      setProperties(data);
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Explore Properties</h1>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-72 shrink-0">
            <FilterSidebar filters={filters} setFilters={setFilters} onSearch={fetchProperties} />
          </div>
          <div className="flex-1">
            {loading ? (
              <LoadingSpinner size="lg" />
            ) : properties.length === 0 ? (
              <div className="text-center py-16 text-gray-500">No properties found. Try adjusting filters.</div>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-4">{properties.length} properties found</p>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {properties.map((p) => (
                    <PropertyCard key={p._id} property={p} onFavouriteToggle={fetchProperties} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Properties;


