const FilterSidebar = ({ filters, setFilters, onSearch }) => {
  const cities = ['Mumbai', 'Bangalore', 'Delhi', 'Pune'];
  const categories = ['flat', 'house', 'PG', 'hostel', 'commercial'];
  const furnishingOptions = ['unfurnished', 'semi-furnished', 'fully-furnished'];
  const amenityOptions = ['Parking', 'Gym', 'WiFi', 'Lift', 'Power Backup', 'Swimming Pool', 'Security'];

  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleAmenity = (amenity) => {
    setFilters((prev) => {
      const current = prev.amenities ? prev.amenities.split(',') : [];
      const updated = current.includes(amenity)
        ? current.filter((a) => a !== amenity)
        : [...current, amenity];
      return { ...prev, amenities: updated.join(',') };
    });
  };

  return (
    <aside className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-5 h-fit sticky top-20">
      <h3 className="font-semibold text-gray-900 text-lg">Filters</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
        <input
          type="text"
          placeholder="Search properties..."
          value={filters.search || ''}
          onChange={(e) => handleChange('search', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
        <select
          value={filters.type || ''}
          onChange={(e) => handleChange('type', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All</option>
          <option value="rent">Rent</option>
          <option value="buy">Buy</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
        <select
          value={filters.city || ''}
          onChange={(e) => handleChange('city', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Locality</label>
        <input
          type="text"
          placeholder="Enter locality"
          value={filters.locality || ''}
          onChange={(e) => handleChange('locality', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          value={filters.category || ''}
          onChange={(e) => handleChange('category', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) => handleChange('minPrice', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">BHK</label>
        <select
          value={filters.bhk || ''}
          onChange={(e) => handleChange('bhk', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Any</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n} BHK</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Furnishing</label>
        <select
          value={filters.furnishing || ''}
          onChange={(e) => handleChange('furnishing', e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Any</option>
          {furnishingOptions.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
        <div className="flex flex-wrap gap-2">
          {amenityOptions.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => toggleAmenity(a)}
              className={`text-xs px-2 py-1 rounded-full border transition ${
                filters.amenities?.includes(a)
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary-300'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onSearch}
        className="w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 transition font-medium"
      >
        Apply Filters
      </button>

      <button
        onClick={() => setFilters({})}
        className="w-full text-gray-500 py-2 text-sm hover:text-gray-700"
      >
        Clear All
      </button>
    </aside>
  );
};

export default FilterSidebar;


