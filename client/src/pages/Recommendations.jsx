import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import PropertyCard from '../components/PropertyCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getRecommendations } from '../services/api';
import { Link } from 'react-router-dom';

const Recommendations = () => {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecommendations()
      .then((res) => setRecs(res.data))
      .catch(() => setRecs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">AI Recommendations</h1>
        <p className="text-gray-500 mb-6">
          Top matches based on your preferences.{' '}
          <Link to="/onboarding" className="text-primary-600 hover:underline">Update preferences</Link>
        </p>

        {loading ? (
          <LoadingSpinner size="lg" />
        ) : recs.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 mb-4">No recommendations yet. Complete the onboarding quiz first!</p>
            <Link to="/onboarding" className="bg-primary-600 text-white px-6 py-2 rounded-lg">Take Quiz</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {recs.map(({ property, score, explanation }) => (
              <div key={property._id} className="bg-white rounded-xl border p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-primary-100 text-primary-700 text-xs font-bold px-2 py-1 rounded-full">
                    Match Score: {score}%
                  </span>
                  <p className="text-sm text-gray-600">{explanation}</p>
                </div>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Recommendations;

