import { api } from '../lib/api';
import { useQuery } from '@tanstack/react-query';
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
