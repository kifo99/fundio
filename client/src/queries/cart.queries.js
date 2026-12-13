import { useMutation } from '@tanstack/react-query';
import { api } from '../lib/api.js';
import { getErrorMessages } from '../utils/getErrorMessages.js';
import store from '../store/store.js';
import { logout } from '../store/authSlice.js';
import { notify } from '../utils/notify.jsx';

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const isAuthRoute = err.config?.url?.startsWith('/auth/');
    if (err.response?.status === 401 && !isAuthRoute) store.dispatch(logout());
    return Promise.reject(err);
  },
);

const getCart = async () => (await api.get('/cart')).data;
const createCart = async () => (await api.post('/cart')).data;

// export const useAddToCart = () =>
//   useMutation({
//     mutationFn: addItemToCart,
//     onSuccess: () => notify.success('Product added to cart!'),
//     onError: (error) => {
//       getErrorMessages(error).forEach((message) => notify.error(message));
//     },
//   });
