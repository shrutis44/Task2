import axios from 'axios';

const API_BASE = 'https://demohotelsapi.pythonanywhere.com/hotels/';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all hotels with optional query params
export const getAllHotels = async (params = {}) => {
  const response = await api.get('', { params });
  return response.data;
};

// Get a single hotel by ID
export const getHotelById = async (id) => {
  const response = await api.get(`${id}/`);
  return response.data;
};

// Create a new hotel
export const createHotel = async (hotelData) => {
  const response = await api.post('', hotelData);
  return response.data;
};

// Update a hotel (full update)
export const updateHotel = async (id, hotelData) => {
  const response = await api.put(`${id}/`, hotelData);
  return response.data;
};

// Partially update a hotel
export const patchHotel = async (id, hotelData) => {
  const response = await api.patch(`${id}/`, hotelData);
  return response.data;
};

// Delete a hotel
export const deleteHotel = async (id) => {
  const response = await api.delete(`${id}/`);
  return response.data;
};

// Build query params helper
export const buildQueryParams = ({
  search = '',
  location = '',
  name = '',
  price = '',
  minPrice = '',
  maxPrice = '',
  rating = '',
  minRating = '',
  maxRating = '',
  orderBy = '',
  limit = '',
  skip = '',
} = {}) => {
  const params = {};
  if (search) params.search = search;
  if (location) params.location = location;
  if (name) params.name = name;
  if (price) params.price = price;
  if (minPrice) params.min_price = minPrice;
  if (maxPrice) params.max_price = maxPrice;
  if (rating) params.rating = rating;
  if (minRating) params.min_rating = minRating;
  if (maxRating) params.max_rating = maxRating;
  if (orderBy) params.order_by = orderBy;
  if (limit) params.limit = limit;
  if (skip !== '' && skip !== undefined) params.skip = skip;
  return params;
};
