import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api.js';
import { getErrorMessages } from '../utils/getErrorMessages.js';
import { notify } from '../utils/notify.jsx';

const getCart = async () => (await api.get('/cartItems')).data;
const createCart = async () => (await api.post('/cartItems')).data;
const createCartItem = async ({ cartId, productId, quantity }) =>
  (await api.post(`/cartItems/${cartId}/${productId}/item`, { quantity })).data;

export const useCart = (enabled = true) =>
  useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
    enabled,
  });

export const useCreateCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCart,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
    onError: (error) => {
      getErrorMessages(error).forEach((message) => notify.error(message));
    },
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCartItem,
    onSuccess: () => {
      notify.success('Product added to cart!');
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (error) => {
      getErrorMessages(error).forEach((message) => notify.error(message));
    },
  });
};
