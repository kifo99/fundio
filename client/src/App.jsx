import { useEffect, useState } from 'react';
import { Navigation } from './components/navigation/Navigation';
import { Auth } from './pages/auth/signup/Auth';
import { Home } from './pages/home/Home';
import { Category } from './pages/category/Category';
import { Product } from './pages/product/Product';
import { User } from './pages/user/User';
import { Route, Routes } from 'react-router';
import { Toaster } from 'sonner';
import { useMe } from './queries/auth.queries';
import { useDispatch } from 'react-redux';
import { logout, setCredentials } from './store/authSlice';
import { Spinner } from './components/ui/Spinner';
import { ProductsCategoriesDrawer } from './components/product/ProductsCategoriesDrawer';

function App() {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useMe();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    if (data) dispatch(setCredentials({ user: data.user }));
  }, [data, dispatch]);

  useEffect(() => {
    if (isError) dispatch(logout());
  });

  if (isLoading) return null;
  return (
    <div>
      <Navigation onSetIsDrawerOpen={setIsDrawerOpen} />
      <ProductsCategoriesDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      <main className="pt-20 md:pt-0 lg:pt-20">
        {isLoading ? (
          <Spinner />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/category/:category" element={<Category />} />
            <Route path="/product/:productId" element={<Product />} />
            <Route path="/user/:userId" element={<User />} />
          </Routes>
        )}
      </main>
      <Toaster />
    </div>
  );
}

export default App;
