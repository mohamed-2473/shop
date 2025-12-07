import axios from 'axios';
import store from '../store/store';
import { setProductsLoading } from '../store/actions/product';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Global request/response interceptors to manage a loading spinner via Redux
// Ensures the spinner is visible for at least minDurationMs
const minDurationMs = 1000; // adjust as needed
let requestStartedAt = 0;

api.interceptors.request.use(
  (config) => {
    requestStartedAt = Date.now();
    store.dispatch(setProductsLoading(true));
    return config;
  },
  (error) => {
    store.dispatch(setProductsLoading(false));
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    const elapsed = Date.now() - requestStartedAt;
    const remaining = Math.max(0, minDurationMs - elapsed);
    if (remaining > 0) {
      setTimeout(() => store.dispatch(setProductsLoading(false)), remaining);
    } else {
      store.dispatch(setProductsLoading(false));
    }
    return response;
  },
  (error) => {
    const elapsed = Date.now() - requestStartedAt;
    const remaining = Math.max(0, minDurationMs - elapsed);
    if (remaining > 0) {
      setTimeout(() => store.dispatch(setProductsLoading(false)), remaining);
    } else {
      store.dispatch(setProductsLoading(false));
    }
    return Promise.reject(error);
  }
);

export default api;
