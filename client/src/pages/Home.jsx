import Layout from '../components/Layout';

const Home = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Find Your Perfect Nest with AI
          </h1>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Discover rental and purchase properties across India. AI-powered recommendations,
            interactive maps, and smart search — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/properties"
              className="bg-white text-primary-700 px-8 py-3 rounded-xl font-semibold hover:bg-primary-50 transition"
            >
              Explore Properties
            </a>
            <a
              href="/onboarding"
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              Get AI Recommendations
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-10">Why NestFinder?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'AI Recommendations', desc: 'Personalized property matches based on your budget, lifestyle, and preferences.' },
            { title: 'Interactive Maps', desc: 'Explore properties on Leaflet maps with markers and detailed popups.' },
            { title: 'Verified Listings', desc: 'Admin-verified properties with ratings, reviews, and neighborhood insights.' },
            { title: 'Smart Search', desc: 'Filter by city, price, BHK, furnishing, amenities and more.' },
            { title: 'Site Visit Booking', desc: 'Schedule visits and pay token amount via Razorpay sandbox.' },
            { title: 'Rental Agreements', desc: 'Auto-generate downloadable PDF rental agreements instantly.' },
          ].map((f) => (
            <div key={f.title} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-primary-700 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-2xl font-bold mb-4">Ready to find your dream home?</h2>
          <p className="text-gray-600 mb-6">Join thousands of buyers and owners on NestFinder today.</p>
          <a href="/register" className="bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-700 transition inline-block">
            Get Started Free
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Home;


