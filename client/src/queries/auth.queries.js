import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import store from '../store/store.js';
import { logout } from '../store/authSlice.js';
import { notify } from '../utils/notify.jsx';
import { api } from '../lib/api.js';

const login = async (data) => (await api.post('/auth/login', data)).data;
const signup = async (data) => (await api.post('/auth/signup', data)).data;
const getMe = async () => (await api.get('/auth/me')).data;
const logoutRequest = async () => await api.post('/auth/logout');

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
    onSuccess: () => notify.success('User logged in!'),
    onError: (error) => {
      console.log(`The error is: ${error}`);
    },
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: signup,
    onSuccess: () => notify.success('Account created!'),
    onError: (error) => {
      console.log(`The error is: ${error}`);
    },
  });
};

export const useMe = () =>
  useQuery({
    queryKey: ['me'],
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutRequest,
    onSuccess: () => {
      store.dispatch(logout());
      queryClient.removeQueries({ queryKey: ['me'] });
      queryClient.removeQueries({ queryKey: ['cart'] });
      notify.success('User logged out!');
    },
    onError: (error) => {
      console.log(`The error is: ${error}`);
    },
  });
};
