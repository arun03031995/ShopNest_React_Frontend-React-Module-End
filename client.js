import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://fakestoreapi.com',
  timeout: 10000,
});

export const getProducts = () => api.get('/products').then((res) => res.data);
export const getProduct = (id) => api.get(`/products/${id}`).then((res) => res.data);

// Turn any Axios error into something a shopper can read.
export function friendlyError(err) {
  if (axios.isCancel(err)) return null;
  if (err.code === 'ECONNABORTED') return 'The store took too long to respond. Please try again.';
  if (!err.response) return "We couldn't reach the store. Check your internet connection and try again.";
  if (err.response.status === 404) return "We couldn't find what you were looking for.";
  if (err.response.status >= 500) return 'The store is having trouble right now. Please try again in a moment.';
  return 'Something went wrong while loading products.';
}
