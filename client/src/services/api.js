import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Friendly error messages for common failures
export const getApiErrorMessage = (err, fallback = 'Something went wrong') => {
  if (!err.response) {
    return 'Cannot reach server. Make sure the backend is running on port 5000 (npm run dev in server folder).';
  }
  const msg = err.response?.data?.message || '';
  if (msg.includes('ENOTFOUND') || msg.includes('MongoServerSelectionError') || msg.includes('connect')) {
    return 'Database not connected. Set your real MongoDB Atlas URI in server/.env and restart the server.';
  }
  return msg || fallback;
};

// Auth
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');
export const updatePreferences = (data) => api.put('/auth/preferences', data);

// Properties
export const getProperties = (params) => api.get('/properties', { params });
export const getPropertyById = (id) => api.get(`/properties/${id}`);
export const createProperty = (data) => {
  const formData = new FormData();
  Object.keys(data).forEach((key) => {
    if (key === 'images') {
      data.images.forEach((file) => formData.append('images', file));
    } else if (typeof data[key] === 'object') {
      formData.append(key, JSON.stringify(data[key]));
    } else {
      formData.append(key, data[key]);
    }
  });
  return api.post('/properties', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const updateProperty = (id, data) => api.put(`/properties/${id}`, data);
export const deleteProperty = (id) => api.delete(`/properties/${id}`);
export const getMyListings = () => api.get('/properties/owner/my-listings');
export const updatePropertyStatus = (id, status) =>
  api.put(`/properties/${id}/status`, { status });

// Favourites & Recommendations
export const toggleFavourite = (propertyId) =>
  api.post(`/favourites/${propertyId}`);
export const getFavourites = () => api.get('/favourites');
export const getRecommendations = () => api.get('/recommendations');

// Bookings
export const createBooking = (data) => api.post('/bookings', data);
export const getMyBookings = () => api.get('/bookings/my');
export const getOwnerBookings = () => api.get('/bookings/owner');
export const updateBookingStatus = (id, status) =>
  api.put(`/bookings/${id}`, { status });

// Reviews
export const createReview = (data) => api.post('/reviews', data);
export const getOwnerReviews = (ownerId) => api.get(`/reviews/owner/${ownerId}`);

// Admin
export const getAdminStats = () => api.get('/admin/stats');
export const getAdminProperties = () => api.get('/admin/properties');
export const verifyProperty = (id) => api.put(`/admin/properties/${id}/verify`);
export const adminDeleteProperty = (id) => api.delete(`/admin/properties/${id}`);
export const getAdminUsers = () => api.get('/admin/users');

// Payments
export const createPaymentOrder = (data) => api.post('/payments/create-order', data);
export const verifyPayment = (data) => api.post('/payments/verify', data);

// PDF
export const downloadAgreement = (bookingId) =>
  api.get(`/pdf/agreement/${bookingId}`, { responseType: 'blob' });

// AI Chat
export const generalChat = (message) => api.post('/ai/chat', { message });
export const propertyChat = (propertyId, message) =>
  api.post(`/ai/chat/property/${propertyId}`, { message });

export default api;
