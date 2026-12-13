import { api } from '../lib/api';
import { useQuery } from '@tanstack/react-query';

const categoryProducts = async (data) => (await api.get('/product', data)).data;

export const useCategoryProducts = () =>
  useQuery({
    queryKey: ['categoryProducts'],
    queryFn: categoryProducts,
    retry: false,
    staleTime: 5 * 60 * 1000,
    select: (data) => data.products,
  });

// TODO add product

// TODO delete product

// TODO edit product
