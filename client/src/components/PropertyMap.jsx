import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';

// Fix default marker icons for Leaflet + Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const PropertyMap = ({ properties, center = [19.076, 72.8777], zoom = 11 }) => {
  if (!properties?.length) {
    return (
      <div className="h-96 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
        No properties to display on map
      </div>
    );
  }

  const mapCenter = properties[0]?.coordinates
    ? [properties[0].coordinates.lat, properties[0].coordinates.lng]
    : center;

  return (
    <MapContainer
      center={mapCenter}
      zoom={zoom}
      className="h-96 w-full rounded-xl z-0"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {properties.map((property) => (
        property.coordinates?.lat && (
          <Marker
            key={property._id}
            position={[property.coordinates.lat, property.coordinates.lng]}
          >
            <Popup>
              <div className="min-w-[180px]">
                <h4 className="font-semibold text-sm">{property.title}</h4>
                <p className="text-xs text-gray-500">{property.locality}, {property.city}</p>
                <p className="text-sm font-bold text-primary-600 mt-1">
                  ₹{property.price?.toLocaleString('en-IN')}
                </p>
                <Link
                  to={`/properties/${property._id}`}
                  className="text-xs text-primary-600 hover:underline mt-1 block"
                >
                  View Details →
                </Link>
              </div>
            </Popup>
          </Marker>
        )
      ))}
    </MapContainer>
  );
};

export default PropertyMap;


