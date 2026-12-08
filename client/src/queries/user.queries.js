import { api } from '../lib/api';
import { useQuery } from '@tanstack/react-query';
import store from '../store/store.js';
import { logout } from '../store/authSlice.js';

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const isAuthRoute = err.config?.url?.startsWith('/user');
    if (err.response?.status === 401 && !isAuthRoute) store.dispatch(logout());
    return Promise.reject(err);
  },
);

const getVendor = async (vendorId) => (await api.get(`/user/vendor/${vendorId}`)).data;

export const useGetVendor = (vendorId) =>
  useQuery({
    queryKey: ['vendor', vendorId],
    queryFn: () => getVendor(vendorId),
    enabled: !!vendorId,
    retry: false,
    staleTime: 5 * 60 * 1000,
    select: (data) => data.vendor,
  });
