import { useParams } from 'react-router';
import { useSelector } from 'react-redux';
import { useGetVendor } from '../../queries/user.queries';
import { UserHeader } from '../../components/user/UserHeader';
import { UserAdminPanel } from '../../components/user/UserAdminPanel';
import { VendorProducts } from '../../components/user/VendorProducts';

export function User() {
  const { userId } = useParams();
  const { data: user, isLoading, isError } = useGetVendor(userId);
  const currentUser = useSelector((state) => state.auth.user);

  const isAdmin = currentUser?.role === 'Admin';
  const isVendor = user?.role === 'Vendor';

  if (isLoading) return <div className="p-6 pt-24 text-[#3D5A45]">Loading…</div>;
  if (isError || !user) return <div className="p-6 pt-24 text-red-700">User not found.</div>;

  // TODO: real admin view (verify user, etc.)
  if (isAdmin) return <UserAdminPanel user={user} />;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-20 pb-16">
      <UserHeader user={user} />
      {isVendor && <VendorProducts vendorId={userId} />}
    </div>
  );
}
